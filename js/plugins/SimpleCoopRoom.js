/*:
 * @plugindesc 最簡聯機房間狀態插件（成為房主 / 加入房間 / 不組隊 / 各自進行事件）
 * @author 你的名字
 *
 * @param CoopSwitchId
 * @text 聯機模式開關ID
 * @type switch
 * @default 1449
 *
 * @param DefaultRooms
 * @text 預設可選房間清單（逗號分隔）
 * @type string
 * @default 冒險房間A, 挑戰房間B, 自由探索C
 *
 * @help
 * ----------------------------------------------------------------------------
 * 【使用說明】
 * 1. 當指定的「聯機模式開關」（預設 #1449）變為 ON 時：
 *    - 自動跳出「成為房主 / 加入房間」選擇視窗。
 * 2. 成為房主：
 *    - 進入房主狀態，地圖下方顯示聯機對話框，不干涉隊伍與事件。
 * 3. 加入房間：
 *    - 出現房間列表，選擇後進入加入狀態，地圖下方顯示聯機對話框。
 * 4. 當聯機開關切為 OFF 時：
 *    - 清除房間狀態並隱藏下方對話框。
 *
 * 【外掛指令】
 * - CoopHostDisconnect   模擬房主斷線（通知所有人退出聯機並關閉開關）
 * - CoopGuestLeave       模擬加入者離開/斷線（僅自己退出聯機並關閉開關）
 * ----------------------------------------------------------------------------
 */

(function() {
    var parameters = PluginManager.parameters('SimpleCoopRoom');
    var coopSwitchId = Number(parameters['CoopSwitchId'] || 1449);
    var defaultRooms = String(parameters['DefaultRooms'] || '冒險房間A, 挑戰房間B, 自由探索C')
        .split(',')
        .map(function(s) { return s.trim(); })
        .filter(function(s) { return s.length > 0; });

    function isCoopSwitchOn() {
        return Boolean(coopSwitchId > 0 && $gameSwitches && $gameSwitches.value(coopSwitchId));
    }

    function setCoopSwitch(val) {
        if (coopSwitchId > 0 && $gameSwitches) {
            $gameSwitches.setValue(coopSwitchId, Boolean(val));
        }
    }

    // ------------------------------------------------------------------------
    // 房間狀態管理（掛在 $gameSystem 隨存檔保存）
    // ------------------------------------------------------------------------
    var _Game_System_initialize = Game_System.prototype.initialize;
    Game_System.prototype.initialize = function() {
        _Game_System_initialize.call(this);
        this.initCoopRoomState();
    };

    Game_System.prototype.initCoopRoomState = function() {
        if (!this._coopState) {
            this._coopState = {
                role: 'none',       // 'none' | 'host' | 'guest'
                roomName: '',
                promptShownForCurrentOn: false
            };
        }
    };

    Game_System.prototype.coopState = function() {
        this.initCoopRoomState();
        return this._coopState;
    };

    Game_System.prototype.enterHostRoom = function(roomName) {
        this.initCoopRoomState();
        this._coopState.role = 'host';
        this._coopState.roomName = roomName || ('房主房間 #' + Math.floor(1000 + Math.random() * 9000));
    };

    Game_System.prototype.enterGuestRoom = function(roomName) {
        this.initCoopRoomState();
        this._coopState.role = 'guest';
        this._coopState.roomName = roomName || '未命名房間';
    };

    Game_System.prototype.exitCoopRoom = function(turnOffSwitch) {
        this.initCoopRoomState();
        this._coopState.role = 'none';
        this._coopState.roomName = '';
        this._coopState.promptShownForCurrentOn = false;
        if (turnOffSwitch) {
            setCoopSwitch(false);
        }
    };

    // ------------------------------------------------------------------------
    // 地圖下方聯機狀態對話框
    // ------------------------------------------------------------------------
    function Window_CoopStatusHud() {
        this.initialize.apply(this, arguments);
    }

    Window_CoopStatusHud.prototype = Object.create(Window_Base.prototype);
    Window_CoopStatusHud.prototype.constructor = Window_CoopStatusHud;

    Window_CoopStatusHud.prototype.initialize = function() {
        var h = this.fittingHeight(1);
        var y = Graphics.boxHeight - h;
        Window_Base.prototype.initialize.call(this, 0, y, Graphics.boxWidth, h);
        this._lastText = '';
        this.hide();
    };

    Window_CoopStatusHud.prototype.updateStatus = function() {
        var st = $gameSystem.coopState();
        if (!isCoopSwitchOn() || st.role === 'none') {
            this.hide();
            this._lastText = '';
            return;
        }

        var roleLabel = st.role === 'host' ? '房主' : '加入者';
        var text = '【聯機中】身分：' + roleLabel + '｜房間：' + st.roomName + '（各自進行事件）';
        if (text !== this._lastText) {
            this._lastText = text;
            this.contents.clear();
            this.drawText(text, 0, 0, this.contentsWidth(), 'left');
        }
        this.show();
    };

    // ------------------------------------------------------------------------
    // 角色選擇：「成為房主」/「加入房間」
    // ------------------------------------------------------------------------
    function Window_CoopRoleSelect() {
        this.initialize.apply(this, arguments);
    }

    Window_CoopRoleSelect.prototype = Object.create(Window_Command.prototype);
    Window_CoopRoleSelect.prototype.constructor = Window_CoopRoleSelect;

    Window_CoopRoleSelect.prototype.initialize = function() {
        Window_Command.prototype.initialize.call(this, 0, 0);
        this.x = Math.floor((Graphics.boxWidth - this.width) / 2);
        this.y = Math.floor((Graphics.boxHeight - this.height) / 2);
        this.hide();
        this.deactivate();
    };

    Window_CoopRoleSelect.prototype.windowWidth = function() {
        return 260;
    };

    Window_CoopRoleSelect.prototype.makeCommandList = function() {
        this.addCommand('成為房主', 'host', true);
        this.addCommand('加入房間', 'join', true);
        this.addCommand('取消聯機', 'cancel', true);
    };

    // ------------------------------------------------------------------------
    // 房間列表視窗
    // ------------------------------------------------------------------------
    function Window_CoopRoomList() {
        this.initialize.apply(this, arguments);
    }

    Window_CoopRoomList.prototype = Object.create(Window_Command.prototype);
    Window_CoopRoomList.prototype.constructor = Window_CoopRoomList;

    Window_CoopRoomList.prototype.initialize = function() {
        Window_Command.prototype.initialize.call(this, 0, 0);
        this.x = Math.floor((Graphics.boxWidth - this.width) / 2);
        this.y = Math.floor((Graphics.boxHeight - this.height) / 2);
        this.hide();
        this.deactivate();
    };

    Window_CoopRoomList.prototype.windowWidth = function() {
        return 300;
    };

    Window_CoopRoomList.prototype.makeCommandList = function() {
        var rooms = defaultRooms.length > 0 ? defaultRooms : ['測試房間 1', '測試房間 2'];
        rooms.forEach(function(rName, i) {
            this.addCommand(rName, 'room_' + i, true);
        }, this);
        this.addCommand('返回上一層', 'back', true);
    };

    // ------------------------------------------------------------------------
    // 掛載到 Scene_Map
    // ------------------------------------------------------------------------
    var _Scene_Map_createAllWindows = Scene_Map.prototype.createAllWindows;
    Scene_Map.prototype.createAllWindows = function() {
        _Scene_Map_createAllWindows.call(this);
        this._coopHud = new Window_CoopStatusHud();
        this._coopRoleWindow = new Window_CoopRoleSelect();
        this._coopRoomWindow = new Window_CoopRoomList();

        this._coopRoleWindow.setHandler('host', this.onSelectHost.bind(this));
        this._coopRoleWindow.setHandler('join', this.onSelectJoin.bind(this));
        this._coopRoleWindow.setHandler('cancel', this.onCancelCoopPrompt.bind(this));

        this._coopRoomWindow.setHandler('cancel', this.onBackFromRoomList.bind(this));
        this._coopRoomWindow.setHandler('back', this.onBackFromRoomList.bind(this));
        var rooms = defaultRooms.length > 0 ? defaultRooms : ['測試房間 1', '測試房間 2'];
        rooms.forEach(function(rName, i) {
            this._coopRoomWindow.setHandler('room_' + i, this.onChooseRoom.bind(this, rName));
        }, this);

        this.addWindow(this._coopHud);
        this.addWindow(this._coopRoleWindow);
        this.addWindow(this._coopRoomWindow);
    };

    Scene_Map.prototype.isCoopModalActive = function() {
        return Boolean(
            (this._coopRoleWindow && this._coopRoleWindow.active) ||
            (this._coopRoomWindow && this._coopRoomWindow.active)
        );
    };

    var _Scene_Map_isPlayerActive = Scene_Map.prototype.isPlayerActive;
    Scene_Map.prototype.isPlayerActive = function() {
        if (this.isCoopModalActive()) return false;
        return _Scene_Map_isPlayerActive.call(this);
    };

    Scene_Map.prototype.onSelectHost = function() {
        this._coopRoleWindow.hide();
        this._coopRoleWindow.deactivate();
        $gameSystem.enterHostRoom();
        if (this._coopHud) this._coopHud.updateStatus();
    };

    Scene_Map.prototype.onSelectJoin = function() {
        this._coopRoleWindow.hide();
        this._coopRoleWindow.deactivate();
        this._coopRoomWindow.refresh();
        this._coopRoomWindow.show();
        this._coopRoomWindow.activate();
        this._coopRoomWindow.select(0);
    };

    Scene_Map.prototype.onBackFromRoomList = function() {
        this._coopRoomWindow.hide();
        this._coopRoomWindow.deactivate();
        this._coopRoleWindow.show();
        this._coopRoleWindow.activate();
        this._coopRoleWindow.select(0);
    };

    Scene_Map.prototype.onChooseRoom = function(roomName) {
        this._coopRoomWindow.hide();
        this._coopRoomWindow.deactivate();
        $gameSystem.enterGuestRoom(roomName);
        if (this._coopHud) this._coopHud.updateStatus();
    };

    Scene_Map.prototype.onCancelCoopPrompt = function() {
        this._coopRoleWindow.hide();
        this._coopRoleWindow.deactivate();
        $gameSystem.exitCoopRoom(true);
        if (this._coopHud) this._coopHud.updateStatus();
    };

    var _Scene_Map_update = Scene_Map.prototype.update;
    Scene_Map.prototype.update = function() {
        _Scene_Map_update.call(this);
        if (!$gameSystem || !$gameSwitches) return;

        var st = $gameSystem.coopState();
        var on = isCoopSwitchOn();

        if (!on) {
            if (st.role !== 'none' || st.promptShownForCurrentOn) {
                $gameSystem.exitCoopRoom(false);
                if (this._coopRoleWindow) {
                    this._coopRoleWindow.hide();
                    this._coopRoleWindow.deactivate();
                }
                if (this._coopRoomWindow) {
                    this._coopRoomWindow.hide();
                    this._coopRoomWindow.deactivate();
                }
            }
            if (this._coopHud) this._coopHud.updateStatus();
            return;
        }

        // 開關為 ON 且尚未選擇身分時，跳出「成為房主 / 加入房間」
        if (st.role === 'none' && !st.promptShownForCurrentOn && !$gameMap.isEventRunning()) {
            st.promptShownForCurrentOn = true;
            if (this._coopRoleWindow) {
                this._coopRoleWindow.refresh();
                this._coopRoleWindow.show();
                this._coopRoleWindow.activate();
                this._coopRoleWindow.select(0);
            }
        }

        if (this._coopHud) this._coopHud.updateStatus();
    };

    // ------------------------------------------------------------------------
    // 外掛指令（方便事件測試斷線與退出流程）
    // ------------------------------------------------------------------------
    var _Game_Interpreter_pluginCommand = Game_Interpreter.prototype.pluginCommand;
    Game_Interpreter.prototype.pluginCommand = function(command, args) {
        _Game_Interpreter_pluginCommand.call(this, command, args);
        if (!$gameSystem) return;

        // 房主斷線：同房所有人（含房主）退出聯機模式、關閉開關，需再聯機需重新開啟開關
        if (command === 'CoopHostDisconnect') {
            $gameSystem.exitCoopRoom(true);
        }
        // 加入者斷線/離開：僅自己退出聯機模式、關閉開關，不影響其他人
        else if (command === 'CoopGuestLeave') {
            if ($gameSystem.coopState().role === 'guest') {
                $gameSystem.exitCoopRoom(true);
            }
        }
    };
})();
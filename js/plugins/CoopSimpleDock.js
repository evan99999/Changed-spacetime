/*:
 * @plugindesc 獨立聯機模式對話框插件（隨開關1449顯示/消失，無複雜外觀）
 * @author 你的名字
 *
 * @param CoopSwitchId
 * @text 聯機模式總開關ID
 * @type switch
 * @default 1449
 *
 * @param MaxPlayers
 * @text 房間人數上限（含房主）
 * @type number
 * @default 4
 */

(function() {
    var parameters = PluginManager.parameters('CoopSimpleDock');
    var coopSwitchId = Number(parameters['CoopSwitchId'] || 1449);
    var maxPlayers = Math.max(2, Math.min(4, Number(parameters['MaxPlayers'] || 4)));

    function isCoopOn() {
        return Boolean(coopSwitchId > 0 && $gameSwitches && $gameSwitches.value(coopSwitchId));
    }

    function setCoopOff() {
        if (coopSwitchId > 0 && $gameSwitches) {
            $gameSwitches.setValue(coopSwitchId, false);
        }
    }

    function getLeaderName() {
        var leader = $gameParty && $gameParty.leader ? $gameParty.leader() : null;
        return (leader && leader.name()) ? leader.name() : '隊長';
    }

    function CoopRuntime() {
        this.reset();
    }

    CoopRuntime.prototype.reset = function() {
        if (this.guestConns) {
            Object.keys(this.guestConns).forEach(function(k) {
                try { this.guestConns[k].close(); } catch (e) {}
            }, this);
        }
        if (this.hostConn) {
            try { this.hostConn.close(); } catch (e) {}
        }
        if (this.peer) {
            try { this.peer.destroy(); } catch (e) {}
        }
        this.peer = null;
        this.hostConn = null;
        this.guestConns = {};
        this.role = 'none'; // 'none' | 'host' | 'guest'
        this.roomId = '';
        this.players = {};
        this.lastText = '聯機模式已開啟（隊長：' + getLeaderName() + '，其餘3位留給其他玩家）';
    };

    CoopRuntime.prototype.stopAndSwitchOff = function() {
        this.reset();
        setCoopOff();
    };

    CoopRuntime.prototype.hostRoom = function() {
        var name = getLeaderName();
        if (typeof Peer === 'undefined') {
            this.role = 'host';
            this.roomId = 'TEST' + Math.floor(1000 + Math.random() * 9000);
            this.players = { local: name };
            this.lastText = '已建立房間（房號:' + this.roomId + '｜1/' + maxPlayers + '人）';
            return;
        }
        this.reset();
        var code = 'CS' + Math.floor(100000 + Math.random() * 900000);
        var self = this;
        var peer = new Peer(code);
        peer.on('open', function(id) {
            self.peer = peer;
            self.role = 'host';
            self.roomId = id;
            self.players = {};
            self.players[id] = name;
            self.lastText = '房主已開房（房號:' + id + '｜1/' + maxPlayers + '人）';
        });
        peer.on('connection', function(conn) {
            if (Object.keys(self.players).length >= maxPlayers) {
                conn.close();
                return;
            }
            self.guestConns[conn.peer] = conn;
            conn.on('data', function(data) {
                if (!data || !data.type) return;
                if (data.type === 'hello') {
                    var pName = data.name || '玩家';
                    self.players[conn.peer] = pName;
                    self.lastText = pName + ' 已加入（' + Object.keys(self.players).length + '/' + maxPlayers + '人）';
                } else if (data.type === 'msg') {
                    var sender = self.players[conn.peer] || '玩家';
                    self.lastText = sender + '：' + data.text;
                    Object.keys(self.guestConns).forEach(function(k) {
                        if (k !== conn.peer && self.guestConns[k].open) {
                            self.guestConns[k].send({ type: 'msg', sender: sender, text: data.text });
                        }
                    });
                }
            });
            conn.on('close', function() {
                var left = self.players[conn.peer];
                delete self.guestConns[conn.peer];
                delete self.players[conn.peer];
                if (left) self.lastText = left + ' 已離開房間';
            });
        });
        peer.on('error', function() {
            self.lastText = '連線錯誤，請稍後再試';
        });
    };

    CoopRuntime.prototype.joinRoom = function(roomCode) {
        var clean = String(roomCode || '').trim().toUpperCase();
        if (!clean) return;
        var name = getLeaderName();
        if (typeof Peer === 'undefined') {
            this.role = 'guest';
            this.roomId = clean;
            this.lastText = '已加入房間 ' + clean;
            return;
        }
        this.reset();
        var self = this;
        var peer = new Peer();
        peer.on('open', function() {
            self.peer = peer;
            var conn = peer.connect(clean, { reliable: true });
            conn.on('open', function() {
                self.hostConn = conn;
                self.role = 'guest';
                self.roomId = clean;
                self.lastText = '已連線至房號 ' + clean;
                conn.send({ type: 'hello', name: name });
            });
            conn.on('data', function(data) {
                if (data && data.type === 'msg') {
                    self.lastText = (data.sender || '玩家') + '：' + data.text;
                }
            });
            conn.on('close', function() {
                self.lastText = '與房主中斷連線';
                self.role = 'none';
            });
        });
        peer.on('error', function() {
            self.lastText = '無法連線至房號 ' + clean;
        });
    };

    CoopRuntime.prototype.sendMsg = function(text) {
        var clean = String(text || '').trim();
        if (!clean) return;
        var name = getLeaderName();
        this.lastText = name + '：' + clean;
        if (this.role === 'host') {
            Object.keys(this.guestConns).forEach(function(k) {
                if (this.guestConns[k].open) {
                    this.guestConns[k].send({ type: 'msg', sender: name, text: clean });
                }
            }, this);
        } else if (this.role === 'guest' && this.hostConn && this.hostConn.open) {
            this.hostConn.send({ type: 'msg', sender: name, text: clean });
        }
    };

    var $coopDock = new CoopRuntime();

    // 簡潔可用的底部對話框視窗
    function Window_CoopSimpleDock() {
        this.initialize.apply(this, arguments);
    }
    Window_CoopSimpleDock.prototype = Object.create(Window_Selectable.prototype);
    Window_CoopSimpleDock.prototype.constructor = Window_CoopSimpleDock;

    Window_CoopSimpleDock.prototype.initialize = function() {
        var w = Graphics.boxWidth;
        var h = 104;
        Window_Selectable.prototype.initialize.call(this, 0, Graphics.boxHeight - h, w, h);
        this._btns = [];
        this.refresh();
        this.hide();
    };

    Window_CoopSimpleDock.prototype.standardPadding = function() { return 8; };

    Window_CoopSimpleDock.prototype.refresh = function() {
        if (!this.contents) return;
        this.contents.clear();
        this._btns = [];

        var w = this.contentsWidth();
        var h = this.contentsHeight();
        var btnW = 84;
        var gap = 6;
        var list = $coopDock.role === 'none'
            ? [
                { id: 'host', text: '開房' },
                { id: 'join', text: '加入' },
                { id: 'off',  text: '關閉' }
              ]
            : [
                { id: 'chat', text: '發話' },
                { id: 'off',  text: '關閉' }
              ];

        var btnsTotalW = list.length * btnW + (list.length - 1) * gap;
        var infoW = Math.max(100, w - btnsTotalW - 12);

        this.contents.fontSize = 15;
        this.drawText($coopDock.lastText, 4, Math.floor((h - 24) / 2), infoW, 'left');

        var startX = infoW + 8;
        var by = 8;
        var bh = h - 16;
        var ox = this.x + this.padding;
        var oy = this.y + this.padding;

        for (var i = 0; i < list.length; i++) {
            var bx = startX + i * (btnW + gap);
            this.contents.fillRect(bx, by, btnW, bh, 'rgba(60, 100, 170, 0.9)');
            this.changeTextColor('#ffffff');
            this.drawText(list[i].text, bx, by + Math.floor((bh - 24) / 2), btnW, 'center');
            this._btns.push({ id: list[i].id, x: ox + bx, y: oy + by, w: btnW, h: bh });
        }
    };

    Window_CoopSimpleDock.prototype.onClickAt = function(gx, gy) {
        for (var i = 0; i < this._btns.length; i++) {
            var b = this._btns[i];
            if (gx >= b.x && gx <= b.x + b.w && gy >= b.y && gy <= b.y + b.h) {
                SoundManager.playOk();
                if (b.id === 'host') {
                    $coopDock.hostRoom();
                } else if (b.id === 'join') {
                    var code = window.prompt('輸入房號：', '');
                    if (code) $coopDock.joinRoom(code);
                } else if (b.id === 'chat') {
                    var msg = window.prompt('輸入訊息：', '');
                    if (msg) $coopDock.sendMsg(msg);
                } else if (b.id === 'off') {
                    $coopDock.stopAndSwitchOff();
                }
                this.refresh();
                return true;
            }
        }
        return false;
    };

    var _Scene_Map_createAllWindows = Scene_Map.prototype.createAllWindows;
    Scene_Map.prototype.createAllWindows = function() {
        _Scene_Map_createAllWindows.call(this);
        this._simpleCoopDock = new Window_CoopSimpleDock();
        this.addWindow(this._simpleCoopDock);
    };

    var _Scene_Map_update = Scene_Map.prototype.update;
    Scene_Map.prototype.update = function() {
        _Scene_Map_update.call(this);
        if (!this._simpleCoopDock) {
            this._simpleCoopDock = new Window_CoopSimpleDock();
            this.addWindow(this._simpleCoopDock);
        }
        var active = isCoopOn() && !($gameMessage && $gameMessage.isBusy()) && !($gameParty && $gameParty.inBattle());
        if (active) {
            if (!this._simpleCoopDock.visible) {
                this._simpleCoopDock.show();
            }
            this._simpleCoopDock.refresh();
            if (TouchInput.isTriggered()) {
                var tx = TouchInput.x;
                var ty = TouchInput.y;
                if (tx >= this._simpleCoopDock.x && tx <= this._simpleCoopDock.x + this._simpleCoopDock.width &&
                    ty >= this._simpleCoopDock.y && ty <= this._simpleCoopDock.y + this._simpleCoopDock.height) {
                    this._simpleCoopDock.onClickAt(tx, ty);
                }
            }
        } else {
            if (!isCoopOn() && ($coopDock.role !== 'none' || $coopDock.peer)) {
                $coopDock.reset();
            }
            if (this._simpleCoopDock.visible) {
                this._simpleCoopDock.hide();
            }
        }
    };
})();
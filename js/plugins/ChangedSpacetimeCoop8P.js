/*:
 * @plugindesc 《螪變》4人聯機完整版 (純RMMV視窗組隊選單 + 選單小點 + 開關1449 + 動態旋轉銀河UI + 自動縮小與公告未讀 + 第10隊隊長偵測 + 雙向交易)
 * @author 你的名字
 *
 * @param VarUnlock
 * @text 聯機模式解鎖變數ID
 * @desc 抵達初始酒館並完成引導後設為 >=1 的變數（預設 719）。
 * @type variable
 * @default 719
 *
 * @param VarCoopActive
 * @text 聯機模式總開關變數ID
 * @desc 聯機進行中設為 1、結束設為 0 的變數（預設 720，與開關 1449 同步運作）。
 * @type variable
 * @default 720
 *
 * @param VarCoopLeader
 * @text 聯機隊長變數ID
 * @desc 目前為聯機隊長時設為 1、否則為 0（預設 721）。
 * @type variable
 * @default 721
 *
 * @param VarGameMode
 * @text 遊戲模式變數ID
 * @desc 1=一般/生存模式, 2=創造模式（預設 722）。
 * @type variable
 * @default 722
 *
 * @param VarBabelKunlun
 * @text 巴別塔號/崑崙副本變數ID
 * @desc 房主進度變數（預設 723）。
 * @type variable
 * @default 723
 *
 * @param SwitchCoopMode
 * @text 聯機模式總開關ID
 * @desc 聯機進行中設為 ON、結束或斷線時強制設為 OFF 的開關（預設 1449）。
 * @type switch
 * @default 1449
 *
 * @param MaxPlayers
 * @text 房間最大人數
 * @desc 含房主上限，與戰鬥人數對齊（預設 4）。
 * @type number
 * @default 4
 *
 * @help
 * 【事件表接法】
 * 在「要開啟"次元通道"(聯機模式)嗎？」顯示選擇 Yes / No 的「當 Yes」內：
 * 放一條插件指令：EnterCoopChannel
 */

(function() {
    var parameters = PluginManager.parameters('ChangedSpacetimeCoop8P');
    var VAR_UNLOCK = Number(parameters['VarUnlock'] || 719);
    var VAR_COOP_ACTIVE = Number(parameters['VarCoopActive'] || 720);
    var VAR_COOP_LEADER = Number(parameters['VarCoopLeader'] || 721);
    var VAR_GAME_MODE = Number(parameters['VarGameMode'] || 722);
    var VAR_BABEL_KUNLUN = Number(parameters['VarBabelKunlun'] || 723);
    var SW_COOP_MODE = Number(parameters['SwitchCoopMode'] !== undefined && parameters['SwitchCoopMode'] !== '' ? parameters['SwitchCoopMode'] : 1449);
    var MAX_PLAYERS = Math.max(2, Math.min(4, Number(parameters['MaxPlayers'] || 4)));
    var COOP_PARTY_INDEX = 9; // 第10隊
    var STORAGE_KEY_FRIENDS = 'CS_COOP_FRIENDS_V1';
    var STORAGE_KEY_OUTBOX = 'CS_COOP_OFFLINE_OUTBOX_V1';
    var STORAGE_KEY_UNREAD = 'CS_COOP_UNREAD_INBOX_V1';

    function nowTimeStr() {
        var d = new Date();
        var hh = String(d.getHours()).padStart(2, '0');
        var mm = String(d.getMinutes()).padStart(2, '0');
        return hh + ':' + mm;
    }

    function isKeyOrUntradableItem(item) {
        if (!item) return true;
        if (DataManager.isItem(item) && item.itypeId === 2) return true;
        if (item.note && /<不可交易>|<untradable>/i.test(item.note)) return true;
        return false;
    }

    function getParty10LeaderActor() {
        if (!$gameParty \vert{}\vert{} !$gameParty.tosPartyMembers) return null;
        var members = $gameParty.tosPartyMembers(COOP_PARTY_INDEX);
        if (!Array.isArray(members) || members.length === 0) return null;
        var leaderId = Number(members[0]);
        if (!leaderId || leaderId <= 0 || leaderId === 163) return null;
        var actor = $gameActors ? $gameActors.actor(leaderId) : null;
        if (!actor || !actor.name() || actor.name().trim() === '') return null;
        return actor;
    }

    function getCoop10Leader() {
        var actor = getParty10LeaderActor() || ($gameParty &&$gameParty.leader());
        return {
            actorId: actor ? actor.actorId() : 1,
            name: actor ? actor.name() : '聖主',
            characterName: actor ? actor.characterName() : 'Actor1',
            characterIndex: actor ? actor.characterIndex() : 0
        };
    }

    function showSimpleMessage(text) {
        if ($gameMessage && !$gameMessage.isBusy()) {$gameMessage.add(text);
        }
    }

    function loadJsonStorage(key, fallback) {
        try {
            var raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (e) {
            return fallback;
        }
    }

    function saveJsonStorage(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
        } catch (e) {}
    }

    // 程式動態繪製銀河星盤 Bitmap
    function createGalaxyBitmap(size) {
        var bmp = new Bitmap(size, size);
        var ctx = bmp._context;
        var cx = size / 2;
        var cy = size / 2;
        var rMax = size * 0.46;

        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.clip();

        var bgGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, rMax);
        bgGrad.addColorStop(0.0, 'rgba(255, 248, 215, 0.98)');
        bgGrad.addColorStop(0.25, 'rgba(130, 175, 255, 0.82)');
        bgGrad.addColorStop(0.65, 'rgba(68, 42, 130, 0.88)');
        bgGrad.addColorStop(1.0, 'rgba(12, 16, 36, 0.96)');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, size, size);

        var arms = 3;
        var colors = ['#ffffff', '#9be2ff', '#ffd68a', '#c9a6ff'];
        for (var a = 0; a < arms; a++) {
            var baseAngle = (Math.PI * 2 / arms) * a;
            for (var i = 1; i <= 28; i++) {
                var t = i / 28;
                var dist = t * (rMax * 0.92);
                var spiralAngle = baseAngle + t * 3.1;
                var jitterR = Math.sin(i * 1.7 + a) * 3.2;
                var jitterA = Math.cos(i * 2.3 + a) * 0.14;
                var px = cx + Math.cos(spiralAngle + jitterA) * (dist + jitterR);
                var py = cy + Math.sin(spiralAngle + jitterA) * (dist + jitterR);
                var starR = Math.max(0.9, (1 - t * 0.55) * 2.4);

                ctx.globalAlpha = Math.max(0.25, 0.95 - t * 0.65);
                ctx.fillStyle = colors[(i + a) % colors.length];
                ctx.beginPath();
                ctx.arc(px, py, starR, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        ctx.globalAlpha = 1.0;
        var coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, size * 0.16);
        coreGrad.addColorStop(0, 'rgba(255, 255, 255, 1)');
        coreGrad.addColorStop(0.5, 'rgba(180, 225, 255, 0.75)');
        coreGrad.addColorStop(1, 'rgba(180, 225, 255, 0)');
        ctx.fillStyle = coreGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, size * 0.16, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();

        ctx.strokeStyle = 'rgba(165, 210, 255, 0.75)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.stroke();

        bmp._setDirty();
        return bmp;
    }

    // ------------------------------------------------------------------------
    // 聯機核心控制器 ($coop8P)
    // ------------------------------------------------------------------------
    function Coop8PManager() {
        this.resetState();
        this.friends = loadJsonStorage(STORAGE_KEY_FRIENDS, []);
        this.offlineOutbox = loadJsonStorage(STORAGE_KEY_OUTBOX, []);
        this.unreadMessages = loadJsonStorage(STORAGE_KEY_UNREAD, []);
    }

    Coop8PManager.prototype.savePersistentData = function() {
        saveJsonStorage(STORAGE_KEY_FRIENDS, this.friends);
        saveJsonStorage(STORAGE_KEY_OUTBOX, this.offlineOutbox);
        saveJsonStorage(STORAGE_KEY_UNREAD, this.unreadMessages);
    };

    Coop8PManager.prototype.resetState = function() {
        this.peer = null;
        this.myId = '';
        this.roomId = '';
        this.roomName = '';
        this.roomPassword = '';
        this.role = 'none';
        this.coopEnabled = false;
        this.hostConn = null;
        this.guestConns = {};
        this.mediaCalls = {};
        this.localStream = null;
        this.micEnabled = false;

        this.hostId = '';
        this.leaderId = '';
        this.squadMemberIds = [];
        this.followingLeaderId = '';

        this.players = {};
        this.publicRooms = {};
        this.chatLogs = [];
        this.backupProgress = null;
        this._lastSyncFrame = 0;
        this.tradeSession = null;
        this.pendingSquadInvite = null;

        this.dockMinimized = false;
        this._autoMinimizedByBusy = false;
    };

    Coop8PManager.prototype.isUnlocked = function() {
        return $gameVariables && Number($gameVariables.value(VAR_UNLOCK)) >= 1;
    };

    Coop8PManager.prototype.isConnected = function() {
        return this.coopEnabled && (this.role === 'host' || this.role === 'guest');
    };

    Coop8PManager.prototype.isHost = function() {
        return this.isConnected() && this.role === 'host';
    };

    Coop8PManager.prototype.isLeader = function() {
        return this.isConnected() && this.leaderId === this.myId;
    };

    Coop8PManager.prototype.isFollowingOther = function() {
        return this.isConnected() && this.followingLeaderId && this.followingLeaderId !== this.myId;
    };

    Coop8PManager.prototype.currentGameMode = function() {
        if (!$gameVariables) return 1;
        var v = Number($gameVariables.value(VAR_GAME_MODE));
        return v > 0 ? v : 1;
    };

    Coop8PManager.prototype.unreadCount = function() {
        return (this.unreadMessages || []).length;
    };

    Coop8PManager.prototype.isPlayerInBusyContext = function() {
        if (!(SceneManager._scene instanceof Scene_Map)) return true;
        if ($gameMessage &&$gameMessage.isBusy()) return true;
        if ($gameParty &&$gameParty.inBattle()) return true;
        if ($gameMap &&$gameMap.isEventRunning()) return true;
        return false;
    };

    Coop8PManager.prototype.appendLog = function(sender, text, kind) {
        this.chatLogs.push({
            time: nowTimeStr(),
            sender: sender || '系統',
            text: text || '',
            kind: kind || 'normal'
        });
        if (this.chatLogs.length > 60) {
            this.chatLogs.shift();
        }
        if (SceneManager._scene && SceneManager._scene.refreshCoopUI) {
            SceneManager._scene.refreshCoopUI();
        }
    };

    Coop8PManager.prototype.forceSwitchOff = function() {
        if (SW_COOP_MODE > 0 && $gameSwitches) {$gameSwitches.setValue(SW_COOP_MODE, false);
        }
        if ($gameVariables) {
            $gameVariables.setValue(VAR_COOP_ACTIVE, 0);$gameVariables.setValue(VAR_COOP_LEADER, 0);
        }
    };

    Coop8PManager.prototype.syncFlags = function() {
        var on = this.isConnected();
        var leader = this.isLeader();
        if (SW_COOP_MODE > 0 && $gameSwitches) {$gameSwitches.setValue(SW_COOP_MODE, Boolean(on));
        }
        if ($gameVariables) {$gameVariables.setValue(VAR_COOP_ACTIVE, on ? 1 : 0);
            $gameVariables.setValue(VAR_COOP_LEADER, (on && leader) ? 1 : 0);
        }
        if ($gameParty &&$gameParty.setTosCoopControl) {
            if (!on) $gameParty.setTosCoopControl('self');
            else if (leader) $gameParty.setTosCoopControl('leader');
            else if (this.isFollowingOther()) $gameParty.setTosCoopControl('host');
            else $gameParty.setTosCoopControl('self');
        }
    };

    Coop8PManager.prototype.activateCoopParty10 = function(mode) {
        if ($gameParty) {
            if ($gameParty.setTosCoopMode)$gameParty.setTosCoopMode(mode);
            if ($gameParty.switchTosParty)$gameParty.switchTosParty(COOP_PARTY_INDEX, true);
        }
    };

    Coop8PManager.prototype.buildSelfSnapshot = function() {
        var info = getCoop10Leader();
        return {
            id: this.myId,
            name: info.name,
            actorId: info.actorId,
            characterName: info.characterName,
            characterIndex: info.characterIndex,
            mapId: $gameMap ? $gameMap.mapId() : 1,
            x: $gamePlayer ? $gamePlayer.x : 0,
            y: $gamePlayer ? $gamePlayer.y : 0,
            dir: $gamePlayer ? $gamePlayer.direction() : 2,
            isHost: this.role === 'host',
            isLeader: this.leaderId === this.myId,
            inSquadOf: this.followingLeaderId || (this.leaderId === this.myId ? this.myId : '')
        };
    };

    Coop8PManager.prototype.checkLocalConnection = function() {
        if (typeof navigator !== 'undefined' && navigator.onLine === false) {
            return { ok: false, reason: '未連線' };
        }
        if (typeof Peer === 'undefined') {
            return { ok: false, reason: '未連線' };
        }
        return { ok: true, reason: '' };
    };

    Coop8PManager.prototype.startCoopEntryFlow = function() {
        var net = this.checkLocalConnection();
        if (!net.ok) {
            SoundManager.playBuzzer();
            showSimpleMessage('未連線');
            return;
        }
        if (!this.isUnlocked()) {
            SoundManager.playBuzzer();
            showSimpleMessage('尚未解鎖聯機模式（需先抵達初始酒館並完成引導）。');
            return;
        }

        var party10Leader = getParty10LeaderActor();
        if (!party10Leader) {
            SoundManager.playBuzzer();
            this.appendLog('系統', '第10隊無編輯隊長角色', 'system');
            showSimpleMessage('第10隊無編輯隊長角色');
            return;
        }

        this.coopEnabled = true;
        this.activateCoopParty10('none');
        this.syncFlags();
        this.appendLog('系統', '已開啟聯機模式，第 10 隊隊長：' + party10Leader.name() + '（上限 ' + MAX_PLAYERS + ' 人）', 'system');

        if (SceneManager._scene instanceof Scene_Map) {
            SceneManager._scene.openRoleChoiceWindow();
        }
    };

    Coop8PManager.prototype.becomeHost = function(roomName, usePassword, password, callback) {
        var net = this.checkLocalConnection();
        if (!net.ok) {
            if (callback) callback(false, '未連線');
            return;
        }
        this.cleanupSocketsOnly();

        var cleanName = String(roomName || '').trim() || (getCoop10Leader().name + '的房間');
        var cleanPwd = usePassword ? String(password || '').trim() : '';
        var code = 'CS' + Math.floor(100000 + Math.random() * 900000);

        var self = this;
        var peer = new Peer(code);

        peer.on('open', function(id) {
            self.peer = peer;
            self.myId = id;
            self.roomId = id;
            self.roomName = cleanName;
            self.roomPassword = cleanPwd;
            self.role = 'host';
            self.coopEnabled = true;
            self.hostId = id;
            self.leaderId = id;
            self.followingLeaderId = id;
            self.squadMemberIds = [id];
            self.dockMinimized = false;

            self.activateCoopParty10('host');
            self.players[id] = self.buildSelfSnapshot();
            self.publicRooms[id] = {
                roomId: id,
                roomName: cleanName,
                hasPassword: Boolean(cleanPwd),
                password: cleanPwd,
                mode: self.currentGameMode(),
                count: 1,
                max: MAX_PLAYERS
            };
            self.syncFlags();
            var pwdNote = cleanPwd ? '已設密碼' : '不使用密碼';
            self.appendLog('系統', '建立房間「' + cleanName + '」（房號:' + id + '｜' + pwdNote + '｜上限' + MAX_PLAYERS + '人）', 'system');
            if (callback) callback(true, id);
        });

        peer.on('connection', function(conn) {
            self.bindHostGuestConnection(conn);
        });

        peer.on('call', function(call) {
            self.handleIncomingCall(call);
        });

        peer.on('error', function() {
            self.endCoopSession(true);
            if (callback) callback(false, '未連線');
        });
    };

    Coop8PManager.prototype.bindHostGuestConnection = function(conn) {
        var self = this;
        conn.on('data', function(data) {
            self.onHostData(conn, data);
        });
        conn.on('close', function() {
            var pid = conn.peer;
            var left = self.players[pid];
            delete self.guestConns[pid];
            delete self.players[pid];
            self.squadMemberIds = self.squadMemberIds.filter(function(x) { return x !== pid; });

            if (self.leaderId === pid) {
                self.leaderId = self.myId;
                self.followingLeaderId = self.myId;
                if (self.squadMemberIds.indexOf(self.myId) === -1) {
                    self.squadMemberIds.unshift(self.myId);
                }
            }
            if (self.publicRooms[self.roomId]) {
                self.publicRooms[self.roomId].count = Object.keys(self.players).length;
            }
            self.syncFlags();
            if (left) {
                var msg = left.name + ' 已離線';
                self.appendLog('系統', msg, 'system');
                self.broadcast({ type: 'system_notice', text: msg });
            }
            self.broadcastRoomState();
        });
    };

    Coop8PManager.prototype.joinRoomById = function(targetRoomId, inputPassword, callback) {
        var net = this.checkLocalConnection();
        if (!net.ok) {
            if (callback) callback(false, '未連線');
            return;
        }
        var cleanId = String(targetRoomId || '').trim().toUpperCase();
        if (!cleanId) {
            if (callback) callback(false, '房號不可空白');
            return;
        }
        this.cleanupSocketsOnly();

        var self = this;
        var peer = new Peer();

        peer.on('open', function(myPeerId) {
            self.peer = peer;
            self.myId = myPeerId;
            self.roomId = cleanId;
            var conn = peer.connect(cleanId, { reliable: true });

            conn.on('open', function() {
                self.hostConn = conn;
                conn.send({
                    type: 'join_request',
                    gameMode: self.currentGameMode(),
                    password: String(inputPassword || ''),
                    player: self.buildSelfSnapshot()
                });
            });

            conn.on('data', function(data) {
                self.onGuestData(data, callback);
            });

            conn.on('close', function() {
                self.appendLog('系統', '房主已斷線或結束聯機，聯機模式結束', 'system');
                self.endCoopSession(true);
            });
        });

        peer.on('call', function(call) {
            self.handleIncomingCall(call);
        });

        peer.on('error', function() {
            self.endCoopSession(true);
            if (callback) callback(false, '未連線');
        });
    };

    Coop8PManager.prototype.cleanupSocketsOnly = function() {
        if (this.localStream) {
            this.localStream.getTracks().forEach(function(t) { t.stop(); });
        }
        Object.keys(this.mediaCalls).forEach(function(k) {
            try { this.mediaCalls[k].close(); } catch (e) {}
        }, this);
        Object.keys(this.guestConns).forEach(function(k) {
            try { this.guestConns[k].close(); } catch (e) {}
        }, this);
        if (this.hostConn) {
            try { this.hostConn.close(); } catch (e) {}
        }
        if (this.peer) {
            try { this.peer.destroy(); } catch (e) {}
        }
        this.peer = null;
        this.hostConn = null;
        this.guestConns = {};
        this.mediaCalls = {};
        this.localStream = null;
        this.micEnabled = false;
    };

    Coop8PManager.prototype.endCoopSession = function(silent) {
        if (this.role === 'host') {
            this.broadcast({ type: 'host_closed_room' });
        }
        this.cleanupSocketsOnly();
        this.restoreProgress();
        this.resetState();
        if ($gameParty && $gameParty.setTosCoopMode) {$gameParty.setTosCoopMode('none');
        }
        this.syncFlags();
        this.forceSwitchOff();
        if (!silent) {
            SoundManager.playCancel();
        }
        if (SceneManager._scene) {
            if (SceneManager._scene.closeAllCoopModalWindows) {
                SceneManager._scene.closeAllCoopModalWindows();
            }
            if (SceneManager._scene.refreshCoopUI) {
                SceneManager._scene.refreshCoopUI();
            }
        }
    };

    Coop8PManager.prototype.applySharedHostData = function(babelVal) {
        if (!$gameVariables) return;
        if (!this.backupProgress) {
            this.backupProgress = { babelVal: $gameVariables.value(VAR_BABEL_KUNLUN) };
        }
        $gameVariables.setValue(VAR_BABEL_KUNLUN, Number(babelVal || 0));
    };

    Coop8PManager.prototype.restoreProgress = function() {
        if (this.backupProgress && $gameVariables) {$gameVariables.setValue(VAR_BABEL_KUNLUN, this.backupProgress.babelVal);
        }
        this.backupProgress = null;
    };

    Coop8PManager.prototype.broadcast = function(packet, excludeId) {
        if (this.role !== 'host') return;
        Object.keys(this.guestConns).forEach(function(pid) {
            if (pid !== excludeId && this.guestConns[pid] && this.guestConns[pid].open) {
                this.guestConns[pid].send(packet);
            }
        }, this);
    };

    Coop8PManager.prototype.sendToHost = function(packet) {
        if (this.role === 'host') {
            this.onHostData({ peer: this.myId }, packet);
        } else if (this.hostConn && this.hostConn.open) {
            this.hostConn.send(packet);
        }
    };

    Coop8PManager.prototype.broadcastRoomState = function() {
        if (this.role !== 'host') return;
        this.players[this.myId] = this.buildSelfSnapshot();
        Object.keys(this.players).forEach(function(pid) {
            this.players[pid].isHost = (pid === this.hostId);
            this.players[pid].isLeader = (pid === this.leaderId);
            this.players[pid].inSquadOf = (this.squadMemberIds.indexOf(pid) !== -1) ? this.leaderId : '';
        }, this);

        if (this.publicRooms[this.roomId]) {
            this.publicRooms[this.roomId].count = Object.keys(this.players).length;
        }

        this.broadcast({
            type: 'room_state',
            roomId: this.roomId,
            roomName: this.roomName,
            hostId: this.hostId,
            leaderId: this.leaderId,
            squadMemberIds: this.squadMemberIds.slice(),
            babelVal: $gameVariables ? $gameVariables.value(VAR_BABEL_KUNLUN) : 0,
            players: this.players
        });
        this.syncFlags();
        this.flushOfflineOutbox();
        if (SceneManager._scene && SceneManager._scene.refreshCoopUI) {
            SceneManager._scene.refreshCoopUI();
        }
    };

    Coop8PManager.prototype.handleIncomingBroadcast = function(text) {
        var clean = String(text || '').trim();
        if (!clean) return;
        if (this.isPlayerInBusyContext()) {
            this.receiveUnreadOrWhisper('系統公告', clean, false);
        } else {
            this.dockMinimized = false;
            this._autoMinimizedByBusy = false;
            this.appendLog('系統公告', clean, 'broadcast');
        }
    };

    Coop8PManager.prototype.onHostData = function(conn, data) {
        if (!data || !data.type) return;
        var senderId = conn.peer;

        if (data.type === 'join_request') {
            if (Object.keys(this.players).length >= MAX_PLAYERS) {
                conn.send({ type: 'join_denied', reason: '房間人數已滿（上限 ' + MAX_PLAYERS + ' 人）' });
                return;
            }
            if (Number(data.gameMode) !== this.currentGameMode()) {
                conn.send({ type: 'join_denied', reason: '遊戲模式不同，無法加入' });
                return;
            }
            if (this.roomPassword && String(data.password || '') !== this.roomPassword) {
                conn.send({ type: 'join_denied', reason: '房間密碼錯誤' });
                return;
            }
            this.guestConns[senderId] = conn;
            var p = data.player;
            p.id = senderId;
            p.isHost = false;
            p.isLeader = false;
            p.inSquadOf = '';
            this.players[senderId] = p;

            conn.send({
                type: 'join_accepted',
                yourId: senderId,
                roomId: this.roomId,
                roomName: this.roomName,
                hostId: this.hostId
            });

            var joinedMsg = p.name + ' 已加入房間';
            this.appendLog('系統', joinedMsg, 'system');
            this.broadcast({ type: 'system_notice', text: joinedMsg }, senderId);
            this.broadcastRoomState();
        } else if (data.type === 'move') {
            if (this.players[senderId]) {
                this.players[senderId].mapId = data.mapId;
                this.players[senderId].x = data.x;
                this.players[senderId].y = data.y;
                this.players[senderId].dir = data.dir;
                this.players[senderId].name = data.name;
                this.players[senderId].characterName = data.characterName;
                this.players[senderId].characterIndex = data.characterIndex;
            }
            this.broadcast({ type: 'peer_move', player: this.players[senderId] }, senderId);
            if (senderId === this.leaderId) {
                this.followLeaderPos(this.players[senderId]);
            }
        } else if (data.type === 'chat') {
            var sName = this.players[senderId] ? this.players[senderId].name : '玩家';
            this.appendLog(sName, data.text, 'normal');
            this.broadcast({ type: 'chat', sender: sName, text: data.text }, senderId);
        } else if (data.type === 'whisper') {
            var fromN = this.players[senderId] ? this.players[senderId].name : '玩家';
            if (data.toId === this.myId) {
                this.receiveUnreadOrWhisper(fromN, data.text, data.isOfflineDelivery);
            } else if (this.guestConns[data.toId]) {
                this.guestConns[data.toId].send({
                    type: 'whisper',
                    fromName: fromN,
                    text: data.text,
                    isOfflineDelivery: Boolean(data.isOfflineDelivery)
                });
            }
        } else if (data.type === 'broadcast') {
            if (senderId !== this.hostId) return;
            this.handleIncomingBroadcast(data.text);
            this.broadcast({ type: 'broadcast', text: data.text }, senderId);
        } else if (data.type === 'invite_squad') {
            if (senderId !== this.leaderId) return;
            if (data.targetId === this.myId) {
                this.onReceiveSquadInvite(
                    senderId,
                    this.players[senderId] ? this.players[senderId].name : '隊長',
                    this.
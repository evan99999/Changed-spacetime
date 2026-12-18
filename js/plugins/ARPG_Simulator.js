/*:
 * @plugindesc [v1.9.8] 動作RPG模擬器 - 新增地面魔法陣右鍵/取消鍵/取消按鈕支援
 * @author Gemini
 *
 * @param --- 基礎戰鬥設定 ---
 * @default
 *
 * @param AttackAnimId
 * @text 預設攻擊動畫 ID
 * @desc 玩家攻擊目標時播放的動畫編號 (若武器有設定攻擊動畫則優先使用武器動畫)
 * @type animation
 * @default 1
 *
 * @param EnemyDefaultAnimId
 * @text 怪物預設攻擊動畫 ID
 * @desc 怪物未設定技能或技能無動畫時，在玩家身上播放的預設動畫
 * @type animation
 * @default 1
 *
 * @param BaseDamage
 * @text 玩家基礎傷害值
 * @desc 每次普通攻擊扣除的血量 (若為0則改用隊長攻擊力計算)
 * @type number
 * @min 0
 * @default 25
 *
 * @param DefaultCritRate
 * @text 保底暴擊率 (%)
 * @desc 當隊長「必殺一擊率」為 0 時使用的預設暴擊機率 (0~100)
 * @type number
 * @min 0
 * @max 100
 * @default 20
 *
 * @param CritMultiplier
 * @text 暴擊傷害倍率
 * @desc 觸發暴擊時的傷害倍數 (例如 1.5 代表 150% 傷害)
 * @type number
 * @decimals 1
 * @min 1.0
 * @default 1.5
 *
 * @param CritBgImage
 * @text 自訂爆擊底圖 (選填)
 * @desc 放在 img/pictures/ 下的爆擊爆炸框圖片檔名；留空則自動程式繪製 RO 經典紅框鋸齒爆炸圖
 * @type file
 * @dir img/pictures/
 * @default
 *
 * @param --- RO ASPD 攻速系統 ---
 * @default
 *
 * @param MaxASPD
 * @text ASPD 攻速上限
 * @desc 角色最終 ASPD 的最大值 (RO 經典上限為 190 或 193)
 * @type number
 * @min 150
 * @max 199
 * @default 193
 *
 * @param UnarmedASPD
 * @text 空手基礎 ASPD
 * @desc 未裝備武器時的基礎 ASPD (預設 160 = 1.25次/秒)
 * @type number
 * @min 100
 * @max 195
 * @default 160
 *
 * @param DefaultWeaponASPD
 * @text 武器預設基礎 ASPD
 * @desc 武器備註未填寫 <ARPG_BaseASPD> 時的預設值 (預設 150 = 1.00次/秒)
 * @type number
 * @min 100
 * @max 195
 * @default 150
 *
 * @param AgiAsdpWeight
 * @text AGI 敏捷攻速係數
 * @desc 每 1 點 AGI 對 ASPD 的基礎貢獻權重 (預設 0.20)
 * @type number
 * @decimals 2
 * @min 0
 * @default 0.20
 *
 * @param DexAsdpWeight
 * @text DEX 靈巧攻速係數
 * @desc 每 1 點 DEX 的貢獻權重
 * @type number
 * @decimals 2
 * @min 0
 * @default 0.05
 *
 * @param DexParamSource
 * @text DEX 對應資料庫能力值
 * @desc 選擇哪一項能力值作為 DEX 計算 (luk=幸運 / hit=命中率*100 / mat=魔法攻擊)
 * @type select
 * @option 幸運 (luk)
 * @value luk
 * @option 命中率 (hit * 100)
 * @value hit
 * @option 魔法攻擊 (mat)
 * @value mat
 * @default luk
 *
 * @param MaxBonusRange
 * @text 長距離武器技能最大額外射程
 * @desc 長距離武器(弓、魔導器、魔法杖)隨技能等級提升時，最多可額外增加幾格射程
 * @type number
 * @min 0
 * @default 5
 *
 * @param --- HUD 與虛擬控制設定 ---
 * @default
 *
 * @param ShowPlayerHud
 * @text 顯示左上角玩家 HP/MP/TP HUD
 * @desc 是否在地圖左上角顯示玩家 HP、MP、TP 條與快捷設定按鈕
 * @type boolean
 * @default true
 *
 * @param ShowAttackZonePreview
 * @text 預設顯示攻擊範圍預覽
 * @desc 是否在地圖上顯示 1 格扇形、2 格扇形或 3 格以上直線攻擊範圍預覽 (可按 V 或在快捷設定切換)
 * @type boolean
 * @default true
 *
 * @param ShowVirtualControls
 * @text 預設為移動裝置版介面
 * @desc true=預設顯示虛擬搖桿與觸控按鍵(移動裝置版介面)，false=預設隱藏(PC版介面)；可在快捷設定中隨時切換
 * @type boolean
 * @default true
 *
 * @param PcAttackKeyCode
 * @text PC版介面主攻擊鍵碼
 * @desc 在 PC版介面模式下觸發主攻擊的鍵盤 keyCode (預設 70 = F 鍵)
 * @type number
 * @min 1
 * @max 255
 * @default 70
 *
 * @param SkillCooldownFrames
 * @text 快捷技能共用冷卻幀數
 * @desc 施放快捷技能後的基礎冷卻時間 (60幀 = 1秒)
 * @type number
 * @min 10
 * @default 60
 *
 * @param Slot1Type
 * @text 快捷鍵 1 預設類型
 * @type select
 * @option 無 (none)
 * @value none
 * @option 技能 (skill)
 * @value skill
 * @option 物品 (item)
 * @value item
 * @default skill
 *
 * @param Slot1Id
 * @text 快捷鍵 1 預設編號 (技能ID或物品ID)
 * @type number
 * @min 0
 * @default 3
 *
 * @param Slot2Type
 * @text 快捷鍵 2 預設類型
 * @type select
 * @option 無 (none)
 * @value none
 * @option 技能 (skill)
 * @value skill
 * @option 物品 (item)
 * @value item
 * @default skill
 *
 * @param Slot2Id
 * @text 快捷鍵 2 預設編號 (技能ID或物品ID)
 * @type number
 * @min 0
 * @default 4
 *
 * @param Slot3Type
 * @text 快捷鍵 3 預設類型
 * @type select
 * @option 無 (none)
 * @value none
 * @option 技能 (skill)
 * @value skill
 * @option 物品 (item)
 * @value item
 * @default item
 *
 * @param Slot3Id
 * @text 快捷鍵 3 預設編號 (技能ID或物品ID)
 * @type number
 * @min 0
 * @default 1
 *
 * @param Slot4Type
 * @text 快捷鍵 4 預設類型
 * @type select
 * @option 無 (none)
 * @value none
 * @option 技能 (skill)
 * @value skill
 * @option 物品 (item)
 * @value item
 * @default item
 *
 * @param Slot4Id
 * @text 快捷鍵 4 預設編號 (技能ID或物品ID)
 * @type number
 * @min 0
 * @default 2
 *
 * @param --- 視覺表現微調 ---
 * @default
 *
 * @param FlashDuration
 * @text 受擊閃紅光持續幀數
 * @desc 受擊時閃爍紅光的時間 (60幀 = 1秒)
 * @type number
 * @min 1
 * @default 12
 *
 * @param DamageFontSize
 * @text 普通傷害字體大小
 * @desc 頭頂跳出普通傷害數字的字體大小 (像素)
 * @type number
 * @min 14
 * @default 24
 *
 * @param HpBarWidth
 * @text 目標血量條寬度
 * @desc 目標下方血量條的像素寬度
 * @type number
 * @default 48
 *
 * @param HpBarHeight
 * @text 目標血量條高度
 * @desc 目標下方血量條的像素高度
 * @type number
 * @default 6
 *
 * @help
 * ============================================================================
 * 動作 RPG 模擬器 (ARPG Simulator v1.9.8)
 * ============================================================================
 * 1. 左上角角色欄顯示 HP、MP（原系統 MP）與下方 TP（原系統 TP）。
 * 2. 武器範圍與特效：
 *    - 短程武器 (<ARPG_WeaponType: 短距離>)：1 格扇形範圍
 *    - 中程武器 (<ARPG_WeaponType: 中距離>)：2 格扇形範圍
 *    - 長程武器 (<ARPG_WeaponType: 長距離>)：3 格以上直線範圍（超過3格比照三格動畫延伸）
 * 3. 魔法類技能（資料庫命中類型為「魔法」或備註 <ARPG_Magic>）：
 *    - 沒有範圍限制
 *    - 單體技能若無指定目標，自動選擇最近目標並施放
 *    - 多目標與全體技能會在地上出現魔法陣，再次點擊後施放；
 *      瞄準時可按右鍵、取消鍵（Esc/X）或點擊「取消」按鈕取消。
 * 4. 地圖上顯示攻擊範圍預覽指示器（可按 V 鍵或在「快捷設定」中開關）。
 * ============================================================================
 */

(function() {
    'use strict';

    var parameters = PluginManager.parameters('ARPG_Simulator');
    var pAttackAnimId = Number(parameters['AttackAnimId'] || 1);
    var pEnemyDefaultAnimId = Number(parameters['EnemyDefaultAnimId'] || 1);
    var pMaxASPD = Number(parameters['MaxASPD'] || 193);
    var pUnarmedASPD = Number(parameters['UnarmedASPD'] || 160);
    var pDefaultWeaponASPD = Number(parameters['DefaultWeaponASPD'] || 150);
    var pAgiAsdpWeight = Number(parameters['AgiAsdpWeight'] || 0.20);
    var pDexAsdpWeight = Number(parameters['DexAsdpWeight'] || 0.05);
    var pDexParamSource = String(parameters['DexParamSource'] || 'luk');
    var pBaseDamage = Number(parameters['BaseDamage'] || 25);
    var pDefaultCritRate = Number(parameters['DefaultCritRate'] || 20) / 100;
    var pCritMultiplier = Number(parameters['CritMultiplier'] || 1.5);
    var pCritBgImage = String(parameters['CritBgImage'] || '');
    var pMaxBonusRange = Number(parameters['MaxBonusRange'] || 5);
    var pShowPlayerHud = String(parameters['ShowPlayerHud'] || 'true') === 'true';
    var pShowAttackZonePreview = String(parameters['ShowAttackZonePreview'] || 'true') === 'true';
    var pShowVirtualControls = String(parameters['ShowVirtualControls'] || 'true') === 'true';
    var pPcAttackKeyCode = Number(parameters['PcAttackKeyCode'] || 70);
    var pSkillCooldownFrames = Number(parameters['SkillCooldownFrames'] || 60);
    var pFlashDuration = Number(parameters['FlashDuration'] || 12);
    var pDamageFontSize = Number(parameters['DamageFontSize'] || 24);
    var pHpBarWidth = Number(parameters['HpBarWidth'] || 48);
    var pHpBarHeight = Number(parameters['HpBarHeight'] || 6);

    var pDefaultSlots = [
        { type: String(parameters['Slot1Type'] || 'none'), id: Number(parameters['Slot1Id'] || 0) },
        { type: String(parameters['Slot2Type'] || 'none'), id: Number(parameters['Slot2Id'] || 0) },
        { type: String(parameters['Slot3Type'] || 'none'), id: Number(parameters['Slot3Id'] || 0) },
        { type: String(parameters['Slot4Type'] || 'none'), id: Number(parameters['Slot4Id'] || 0) }
    ];

    //=========================================================================
    // PC 鍵盤快捷鍵註冊：主攻擊鍵 (預設 F)、1~4 施放技能/物品，K 鍵開啟快捷欄設定介面，V 鍵切換範圍預覽
    //=========================================================================
    if (pPcAttackKeyCode > 0) {
        Input.keyMapper[pPcAttackKeyCode] = 'arpg_pc_attack';
    }
    Input.keyMapper[49] = 'arpg_slot1';
    Input.keyMapper[50] = 'arpg_slot2';
    Input.keyMapper[51] = 'arpg_slot3';
    Input.keyMapper[52] = 'arpg_slot4';
    Input.keyMapper[97] = 'arpg_slot1';
    Input.keyMapper[98] = 'arpg_slot2';
    Input.keyMapper[99] = 'arpg_slot3';
    Input.keyMapper[100] = 'arpg_slot4';
    Input.keyMapper[75] = 'arpg_hotkey_menu'; // K 鍵
    Input.keyMapper[86] = 'arpg_toggle_preview'; // V 鍵

    //=========================================================================
    // 技能類型輔助函式：魔法類判定 & 多目標/全體判定
    //=========================================================================
    function isArpgMagicSkill(skill) {
        if (!skill) return false;
        if (skill.hitType === 2) return true;
        if (skill.note && /<ARPG_(?:Magic|NoRangeLimit)>/i.test(skill.note)) {
            return true;
        }
        return false;
    }

    function isArpgMultiOrAllSkill(skill) {
        if (!skill) return false;
        if (skill.scope === 2 || (skill.scope >= 4 && skill.scope <= 6)) {
            return true;
        }
        if (skill.note && /<ARPG_(?:MultiTarget|AoE|MagicCircle)>/i.test(skill.note)) {
            return true;
        }
        return false;
    }

    //=========================================================================
    // Game_System 擴充：儲存快捷鍵 1~4 設定、冷卻計時、介面模式、範圍預覽與系統提醒佇列
    //=========================================================================
    var _Game_System_initialize = Game_System.prototype.initialize;
    Game_System.prototype.initialize = function() {
        _Game_System_initialize.call(this);
        this.initArpgHotkeys();
        this.initArpgUiMode();
        this.initArpgZonePreview();
        this._arpgSystemNotices = [];
    };

    Game_System.prototype.initArpgZonePreview = function() {
        if (typeof this._arpgShowZonePreview !== 'boolean') {
            this._arpgShowZonePreview = pShowAttackZonePreview;
        }
    };

    Game_System.prototype.isArpgZonePreviewEnabled = function() {
        this.initArpgZonePreview();
        return this._arpgShowZonePreview;
    };

    Game_System.prototype.toggleArpgZonePreview = function() {
        this._arpgShowZonePreview = !this.isArpgZonePreviewEnabled();
        return this._arpgShowZonePreview;
    };

    Game_System.prototype.pushArpgSystemNotice = function(text) {
        if (!this._arpgSystemNotices) {
            this._arpgSystemNotices = [];
        }
        var last = this._arpgSystemNotices[this._arpgSystemNotices.length - 1];
        if (last === text) return;
        this._arpgSystemNotices.push(text);
    };

    Game_System.prototype.shiftArpgSystemNotice = function() {
        if (!this._arpgSystemNotices || this._arpgSystemNotices.length === 0) {
            return null;
        }
        return this._arpgSystemNotices.shift();
    };

    Game_System.prototype.initArpgUiMode = function() {
        if (this._arpgUiMode !== 'mobile' && this._arpgUiMode !== 'pc') {
            this._arpgUiMode = pShowVirtualControls ? 'mobile' : 'pc';
        }
    };

    Game_System.prototype.getArpgUiMode = function() {
        this.initArpgUiMode();
        return this._arpgUiMode;
    };

    Game_System.prototype.setArpgUiMode = function(mode) {
        this._arpgUiMode = (mode === 'pc') ? 'pc' : 'mobile';
        if (this._arpgUiMode === 'pc' && $gamePlayer) {
            $gamePlayer.setArpgJoystickDirection(0);
        }
    };

    Game_System.prototype.toggleArpgUiMode = function() {
        var next = (this.getArpgUiMode() === 'mobile') ? 'pc' : 'mobile';
        this.setArpgUiMode(next);
        return this._arpgUiMode;
    };

    Game_System.prototype.getArpgUiModeLabel = function() {
        return this.getArpgUiMode() === 'pc' ? 'PC版介面' : '移動裝置版介面';
    };

    Game_System.prototype.initArpgHotkeys = function() {
        if (!this._arpgHotkeys) {
            this._arpgHotkeys = [
                { type: pDefaultSlots[0].type, id: pDefaultSlots[0].id, cd: 0, maxCd: 1 },
                { type: pDefaultSlots[1].type, id: pDefaultSlots[1].id, cd: 0, maxCd: 1 },
                { type: pDefaultSlots[2].type, id: pDefaultSlots[2].id, cd: 0, maxCd: 1 },
                { type: pDefaultSlots[3].type, id: pDefaultSlots[3].id, cd: 0, maxCd: 1 }
            ];
        }
    };

    Game_System.prototype.getArpgHotkeys = function() {
        this.initArpgHotkeys();
        return this._arpgHotkeys;
    };

    Game_System.prototype.setArpgHotkey = function(slotIndex1Based, type, id) {
        this.initArpgHotkeys();
        var idx = slotIndex1Based - 1;
        if (idx >= 0 && idx < 4) {
            this._arpgHotkeys[idx] = {
                type: (type === 'skill' || type === 'item') ? type : 'none',
                id: Number(id) || 0,
                cd: 0,
                maxCd: 1
            };
        }
    };

    Game_System.prototype.clearArpgHotkey = function(slotIndex1Based) {
        this.setArpgHotkey(slotIndex1Based, 'none', 0);
    };

    Game_System.prototype.updateArpgHotkeyCooldowns = function() {
        this.initArpgHotkeys();
        for (var i = 0; i < 4; i++) {
            if (this._arpgHotkeys[i].cd > 0) {
                this._arpgHotkeys[i].cd--;
            }
        }
    };

    //=========================================================================
    // 武器攻擊範圍幾何判定輔助函式：
    // 短程武器: 1格扇形範圍 | 中程武器: 2格扇形範圍 | 長程武器: 3格以上直線範圍
    //=========================================================================
    function getArpgRelativeCoords(px, py, tx, ty, dir) {
        var dx = tx - px;
        var dy = ty - py;
        if (dir === 6) {
            return { forward: dx, side: dy };
        } else if (dir === 4) {
            return { forward: -dx, side: -dy };
        } else if (dir === 2) {
            return { forward: dy, side: -dx };
        } else if (dir === 8) {
            return { forward: -dy, side: dx };
        }
        return { forward: dx, side: dy };
    }

    function isTileInArpgWeaponZone(px, py, tx, ty, dir, weaponCat, extraLineRange) {
        var rel = getArpgRelativeCoords(px, py, tx, ty, dir);
        var f = rel.forward;
        var s = rel.side;

        if (weaponCat === '長距離') {
            var maxLine = Math.max(3, Number(extraLineRange) || 3);
            return s === 0 && f >= 1 && f <= maxLine;
        } else if (weaponCat === '中距離') {
            return f >= 1 && f <= 2 && Math.abs(s) <= f;
        } else {
            return f === 1 && Math.abs(s) <= 1;
        }
    }

    //=========================================================================
    // 地面魔法陣元件 (Sprite_ArpgMagicCircle) 與「取消」按鈕
    //=========================================================================
    function Sprite_ArpgMagicCircle() {
        this.initialize.apply(this, arguments);
    }

    Sprite_ArpgMagicCircle.prototype = Object.create(Sprite.prototype);
    Sprite_ArpgMagicCircle.prototype.constructor = Sprite_ArpgMagicCircle;

    Sprite_ArpgMagicCircle.prototype.initialize = function(mapX, mapY, isAllTargets) {
        Sprite.prototype.initialize.call(this);
        this._mapX = mapX;
        this._mapY = mapY;
        this._isAllTargets = !!isAllTargets;
        this.anchor.x = 0.5;
        this.anchor.y = 0.5;
        this.z = 2;
        this.buildMagicCircleBitmap();
        this.createCancelButton();
        this.updateScreenPos();
    };

    Sprite_ArpgMagicCircle.prototype.createCancelButton = function() {
        var w = 82;
        var h = 28;
        var bmp = new Bitmap(w, h);
        var ctx = bmp._context;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(7, 0);
        ctx.lineTo(w - 7, 0);
        ctx.quadraticCurveTo(w, 0, w, 7);
        ctx.lineTo(w, h - 7);
        ctx.quadraticCurveTo(w, h, w - 7, h);
        ctx.lineTo(7, h);
        ctx.quadraticCurveTo(0, h, 0, h - 7);
        ctx.lineTo(0, 7);
        ctx.quadraticCurveTo(0, 0, 7, 0);
        ctx.closePath();

        ctx.fillStyle = 'rgba(42, 18, 22, 0.90)';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#ff8a80';
        ctx.stroke();
        ctx.restore();
        bmp._setDirty();

        bmp.fontSize = 14;
        bmp.fontBold = true;
        bmp.outlineColor = 'rgba(0, 0, 0, 0.95)';
        bmp.outlineWidth = 3;
        bmp.textColor = '#ffebee';
        bmp.drawText('取消', 0, 0, w, h, 'center');

        this._cancelBtn = new Sprite(bmp);
        this._cancelBtn.anchor.x = 0.5;
        this._cancelBtn.anchor.y = 0.5;
        this._cancelBtn.x = 0;
        this._cancelBtn.y = Math.min(130, Math.floor(this.bitmap.height * 0.42));
        this.addChild(this._cancelBtn);
    };

    Sprite_ArpgMagicCircle.prototype.isPointInsideCancelBtn = function(screenX, screenY) {
        if (!this.visible || !this._cancelBtn) return false;
        var cx = this.x + this._cancelBtn.x * this.scale.x;
        var cy = this.y + this._cancelBtn.y * this.scale.y;
        var hw = (this._cancelBtn.width * this.scale.x) / 2 + 6;
        var hh = (this._cancelBtn.height * this.scale.y) / 2 + 6;
        return Math.abs(screenX - cx) <= hw && Math.abs(screenY - cy) <= hh;
    };

    Sprite_ArpgMagicCircle.prototype.setMapTile = function(mapX, mapY) {
        this._mapX = mapX;
        this._mapY = mapY;
        this.updateScreenPos();
    };

    Sprite_ArpgMagicCircle.prototype.updateScreenPos = function() {
        if (!$gameMap) return;
        var tw = $gameMap.tileWidth();
        var th = $gameMap.tileHeight();
        if (this._isAllTargets) {
            this.x = Graphics.boxWidth / 2;
            this.y = Graphics.boxHeight / 2;
        } else {
            this.x = Math.round((this._mapX - $gameMap.displayX() + 0.5) * tw);
            this.y = Math.round((this._mapY - $gameMap.displayY() + 0.5) * th);
        }
    };

    Sprite_ArpgMagicCircle.prototype.buildMagicCircleBitmap = function() {
        var tw = $gameMap ? $gameMap.tileWidth() : 48;
        var radius = this._isAllTargets ? Math.min(Graphics.boxWidth, Graphics.boxHeight) * 0.34 : tw * 2.1;
        var size = Math.ceil(radius * 2 + 28);
        var bmp = new Bitmap(size, size);
        var ctx = bmp._context;
        var cx = size / 2;
        var cy = size / 2;

        ctx.save();
        var grad = ctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius);
        grad.addColorStop(0, 'rgba(130, 220, 255, 0.10)');
        grad.addColorStop(0.65, 'rgba(145, 95, 255, 0.24)');
        grad.addColorStop(1, 'rgba(90, 210, 255, 0.52)');

        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.lineWidth = 2.5;
        ctx.strokeStyle = 'rgba(170, 240, 255, 0.92)';
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(cx, cy, radius * 0.76, 0, Math.PI * 2);
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = 'rgba(235, 190, 255, 0.85)';
        ctx.stroke();

        var rInner = radius * 0.76;
        for (var t = 0; t < 2; t++) {
            ctx.beginPath();
            for (var i = 0; i < 3; i++) {
                var ang = (i * Math.PI * 2) / 3 + (t * Math.PI) / 3;
                var px = cx + Math.cos(ang) * rInner;
                var py = cy + Math.sin(ang) * rInner;
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.strokeStyle = t === 0 ? 'rgba(140, 235, 255, 0.75)' : 'rgba(255, 215, 130, 0.72)';
            ctx.lineWidth = 1.5;
            ctx.stroke();
        }

        var ticks = 12;
        for (var k = 0; k < ticks; k++) {
            var a = (k * Math.PI * 2) / ticks;
            var tx = cx + Math.cos(a) * (radius * 0.9);
            var ty = cy + Math.sin(a) * (radius * 0.9);
            ctx.beginPath();
            ctx.arc(tx, ty, 3, 0, Math.PI * 2);
            ctx.fillStyle = '#fff59d';
            ctx.fill();
        }

        ctx.restore();
        bmp._setDirty();
        this.bitmap = bmp;
    };

    Sprite_ArpgMagicCircle.prototype.update = function() {
        Sprite.prototype.update.call(this);
        this.updateScreenPos();
        this.rotation += 0.025;
        var pulse = 0.95 + Math.sin(Graphics.frameCount * 0.14) * 0.05;
        this.scale.x = pulse;
        this.scale.y = pulse;
        if (this._cancelBtn) {
            this._cancelBtn.rotation = -this.rotation;
        }
    };

    //=========================================================================
    // 地圖攻擊範圍預覽指示器 (Sprite_ArpgAttackZonePreview)
    //=========================================================================
    function Sprite_ArpgAttackZonePreview() {
        this.initialize.apply(this, arguments);
    }

    Sprite_ArpgAttackZonePreview.prototype = Object.create(Sprite.prototype);
    Sprite_ArpgAttackZonePreview.prototype.constructor = Sprite_ArpgAttackZonePreview;

    Sprite_ArpgAttackZonePreview.prototype.initialize = function() {
        Sprite.prototype.initialize.call(this);
        this.anchor.x = 0.5;
        this.anchor.y = 0.5;
        this.z = 2;
        this._lastHash = '';
        this.rebuildBitmap(1, 3, '短距離', false);
    };

    Sprite_ArpgAttackZonePreview.prototype.update = function() {
        Sprite.prototype.update.call(this);
        var enabled = $gameSystem && $gameSystem.isArpgZonePreviewEnabled();
        var leader = $gameParty ? $gameParty.leader() : null;
        if (!enabled || !leader || leader.isDead() || !$gamePlayer || $gameMap.isEventRunning()) {
            this.visible = false;
            return;
        }

        this.visible = true;
        var tw = $gameMap.tileWidth();
        var th = $gameMap.tileHeight();
        this.x = $gamePlayer.screenX();
        this.y = $gamePlayer.screenY() - Math.floor(th / 2);

        var dir = $gamePlayer.direction();
        var weaponCat = leader.getArpgWeaponCategory();
        var lineRange = weaponCat === '長距離' ? Math.max(3, leader.getArpgAttackRange()) : 3;
        var hitTargets = $gamePlayer.findTargetsInWeaponZone(dir, weaponCat, lineRange);
        var hasTargetInZone = hitTargets.length > 0;

        var hash = [
            $gamePlayer.x,
            $gamePlayer.y,
            dir,
            weaponCat,
            lineRange,
            tw,
            th,
            hasTargetInZone ? 1 : 0
        ].join(':');

        if (this._lastHash !== hash) {
            this._lastHash = hash;
            this.rebuildBitmap(dir, lineRange, weaponCat, hasTargetInZone);
        }

        var pulse = 0.88 + Math.sin(Graphics.frameCount * 0.12) * 0.12;
        this.opacity = Math.floor(220 * pulse);
    };

    Sprite_ArpgAttackZonePreview.prototype.rebuildBitmap = function(dir, lineRange, weaponCat, hasTargetInZone) {
        var tw = $gameMap.tileWidth();
        var th = $gameMap.tileHeight();
        var span = weaponCat === '長距離' ? Math.max(3, lineRange) : (weaponCat === '中距離' ? 2 : 1);
        var pad = 2;
        var bmpW = (span * 2 + 1) * tw + pad * 2;
        var bmpH = (span * 2 + 1) * th + pad * 2;

        if (!this.bitmap || this.bitmap.width !== bmpW || this.bitmap.height !== bmpH) {
            this.bitmap = new Bitmap(bmpW, bmpH);
        } else {
            this.bitmap.clear();
        }

        var ctx = this.bitmap._context;
        var cx = bmpW / 2;
        var cy = bmpH / 2;

        var fillColor = hasTargetInZone ? 'rgba(255, 95, 65, 0.34)' : 'rgba(80, 215, 255, 0.22)';
        var strokeColor = hasTargetInZone ? 'rgba(255, 215, 90, 0.92)' : 'rgba(140, 235, 255, 0.85)';

        ctx.save();
        for (var rx = -span; rx <= span; rx++) {
            for (var ry = -span; ry <= span; ry++) {
                var tx = $gamePlayer.x + rx;
                var ty = $gamePlayer.y + ry;
                if (!isTileInArpgWeaponZone($gamePlayer.x, $gamePlayer.y, tx, ty, dir, weaponCat, lineRange)) {
                    continue;
                }

                var x0 = Math.round(cx + rx * tw - tw / 2) + 1;
                var y0 = Math.round(cy + ry * th - th / 2) + 1;
                var w0 = tw - 2;
                var h0 = th - 2;

                ctx.fillStyle = fillColor;
                ctx.fillRect(x0, y0, w0, h0);

                ctx.lineWidth = 2;
                ctx.strokeStyle = strokeColor;
                ctx.strokeRect(x0 + 0.5, y0 + 0.5, w0 - 1, h0 - 1);
            }
        }
        ctx.restore();
        this.bitmap._setDirty();
    };

    //=========================================================================
    // 角色攻擊刀光／扇形／直線視覺特效元件 (Sprite_ArpgWeaponZoneEffect)
    //=========================================================================
    function Sprite_ArpgWeaponZoneEffect() {
        this.initialize.apply(this, arguments);
    }

    Sprite_ArpgWeaponZoneEffect.prototype = Object.create(Sprite.prototype);
    Sprite_ArpgWeaponZoneEffect.prototype.constructor = Sprite_ArpgWeaponZoneEffect;

    Sprite_ArpgWeaponZoneEffect.prototype.initialize = function(character, dir, weaponCat, lineRange) {
        Sprite.prototype.initialize.call(this);
        this._character = character;
        this._dir = dir;
        this._weaponCat = weaponCat || '短距離';
        this._lineRange = Math.max(3, Number(lineRange) || 3);
        this._duration = 16;
        this._maxDuration = 16;
        this.anchor.x = 0.5;
        this.anchor.y = 0.5;
        this.z = 4;

        this.buildZoneBitmap();
        this.updatePosition();
    };

    Sprite_ArpgWeaponZoneEffect.prototype.buildZoneBitmap = function() {
        var tw = $gameMap.tileWidth();
        var th = $gameMap.tileHeight();

        if (this._weaponCat === '長距離') {
            var tiles = Math.max(3, this._lineRange);
            var len = tw * (tiles + 0.2);
            var h = th * 1.1;
            var bmp = new Bitmap(len, h);
            var ctx = bmp._context;
            ctx.save();

            var tipLen = Math.min(tw * 0.65, len * 0.22);
            var grad = ctx.createLinearGradient(0, h / 2, len, h / 2);
            grad.addColorStop(0, 'rgba(255, 240, 150, 0.92)');
            grad.addColorStop(0.65, 'rgba(255, 195, 60, 0.72)');
            grad.addColorStop(1, 'rgba(255, 140, 20, 0.0)');

            ctx.beginPath();
            ctx.moveTo(4, h * 0.25);
            ctx.lineTo(len - tipLen, h * 0.36);
            ctx.lineTo(len, h * 0.5);
            ctx.lineTo(len - tipLen, h * 0.64);
            ctx.lineTo(4, h * 0.75);
            ctx.closePath();
            ctx.fillStyle = grad;
            ctx.fill();

            ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
            ctx.lineWidth = 2;
            ctx.stroke();
            ctx.restore();
            bmp._setDirty();

            this.bitmap = bmp;
            this.anchor.x = 0.08;
            this.anchor.y = 0.5;
        } else if (this._weaponCat === '中距離') {
            var r = tw * 2.25;
            var size = r * 2 + 12;
            var bmp2 = new Bitmap(size, size);
            var ctx2 = bmp2._context;
            var cx2 = size / 2;
            var cy2 = size / 2;
            var halfAngle2 = (58 * Math.PI) / 180;

            ctx2.save();
            var grad2 = ctx2.createRadialGradient(cx2, cy2, r * 0.25, cx2, cy2, r);
            grad2.addColorStop(0, 'rgba(255, 210, 90, 0.12)');
            grad2.addColorStop(0.65, 'rgba(255, 175, 50, 0.58)');
            grad2.addColorStop(1, 'rgba(255, 250, 190, 0.92)');

            ctx2.beginPath();
            ctx2.moveTo(cx2, cy2);
            ctx2.arc(cx2, cy2, r, -halfAngle2, halfAngle2);
            ctx2.closePath();
            ctx2.fillStyle = grad2;
            ctx2.fill();

            ctx2.beginPath();
            ctx2.arc(cx2, cy2, r * 0.96, -halfAngle2, halfAngle2);
            ctx2.strokeStyle = 'rgba(255, 255, 255, 0.95)';
            ctx2.lineWidth = 3.5;
            ctx2.stroke();

            ctx2.beginPath();
            ctx2.arc(cx2, cy2, r * 0.65, -halfAngle2 * 0.9, halfAngle2 * 0.9);
            ctx2.strokeStyle = 'rgba(255, 225, 120, 0.75)';
            ctx2.lineWidth = 2;
            ctx2.stroke();
            ctx2.restore();
            bmp2._setDirty();

            this.bitmap = bmp2;
            this.anchor.x = 0.5;
            this.anchor.y = 0.5;
        } else {
            var r1 = tw * 1.38;
            var size1 = r1 * 2 + 12;
            var bmp1 = new Bitmap(size1, size1);
            var ctx1 = bmp1._context;
            var cx1 = size1 / 2;
            var cy1 = size1 / 2;
            var halfAngle1 = (55 * Math.PI) / 180;

            ctx1.save();
            var grad1 = ctx1.createRadialGradient(cx1, cy1, r1 * 0.2, cx1, cy1, r1);
            grad1.addColorStop(0, 'rgba(255, 240, 180, 0.15)');
            grad1.addColorStop(0.7, 'rgba(255, 220, 110, 0.65)');
            grad1.addColorStop(1, 'rgba(255, 255, 255, 0.95)');

            ctx1.beginPath();
            ctx1.moveTo(cx1, cy1);
            ctx1.arc(cx1, cy1, r1, -halfAngle1, halfAngle1);
            ctx1.closePath();
            ctx1.fillStyle = grad1;
            ctx1.fill();

            ctx1.beginPath();
            ctx1.arc(cx1, cy1, r1 * 0.95, -halfAngle1, halfAngle1);
            ctx1.strokeStyle = '#ffffff';
            ctx1.lineWidth = 3;
            ctx1.stroke();
            ctx1.restore();
            bmp1._setDirty();

            this.bitmap = bmp1;
            this.anchor.x = 0.5;
            this.anchor.y = 0.5;
        }

        if (this._dir === 6) {
            this.rotation = 0;
        } else if (this._dir === 2) {
            this.rotation = Math.PI / 2;
        } else if (this._dir === 4) {
            this.rotation = Math.PI;
        } else if (this._dir === 8) {
            this.rotation = -Math.PI / 2;
        }
    };

    Sprite_ArpgWeaponZoneEffect.prototype.updatePosition = function() {
        if (!this._character) return;
        var baseX = this._character.screenX();
        var baseY = this._character.screenY() - $gameMap.tileHeight() * 0.45;
        var offset = 8;
        if (this._dir === 6) baseX += offset;
        else if (this._dir === 4) baseX -= offset;
        else if (this._dir === 2) baseY += offset;
        else if (this._dir === 8) baseY -= offset;
        this.x = baseX;
        this.y = baseY;
    };

    Sprite_ArpgWeaponZoneEffect.prototype.update = function() {
        Sprite.prototype.update.call(this);
        this.updatePosition();
        if (this._duration > 0) {
            var progress = 1 - (this._duration / this._maxDuration);
            var scale = 0.82 + progress * 0.24;
            this.scale.x = scale;
            this.scale.y = scale;
            if (this._duration <= 6) {
                this.opacity = Math.max(0, Math.floor(255 * (this._duration / 6)));
            }
            this._duration--;
        }
    };

    Sprite_ArpgWeaponZoneEffect.prototype.isFinished = function() {
        return this._duration <= 0;
    };

    //=========================================================================
    // 系統提醒橫幅元件 (Sprite_ArpgSystemNotice)：MP / TP 不足等即時提醒
    //=========================================================================
    function Sprite_ArpgSystemNotice() {
        this.initialize.apply(this, arguments);
    }

    Sprite_ArpgSystemNotice.prototype = Object.create(Sprite.prototype);
    Sprite_ArpgSystemNotice.prototype.constructor = Sprite_ArpgSystemNotice;

    Sprite_ArpgSystemNotice.prototype.initialize = function() {
        Sprite.prototype.initialize.call(this);
        this._width = 320;
        this._height = 36;
        this._timer = 0;
        this._maxTimer = 90;
        this.x = Math.floor((Graphics.boxWidth - this._width) / 2);
        this.y = 18;
        this.opacity = 0;
        this.visible = false;
        this.bitmap = new Bitmap(this._width, this._height);
    };

    Sprite_ArpgSystemNotice.prototype.showNotice = function(message) {
        this._timer = this._maxTimer;
        this.opacity = 255;
        this.visible = true;

        var bmp = this.bitmap;
        var ctx = bmp._context;
        var w = this._width;
        var h = this._height;

        bmp.clear();
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(8, 0);
        ctx.lineTo(w - 8, 0);
        ctx.quadraticCurveTo(w, 0, w, 8);
        ctx.lineTo(w, h - 8);
        ctx.quadraticCurveTo(w, h, w - 8, h);
        ctx.lineTo(8, h);
        ctx.quadraticCurveTo(0, h, 0, h - 8);
        ctx.lineTo(0, 8);
        ctx.quadraticCurveTo(0, 0, 8, 0);
        ctx.closePath();

        ctx.fillStyle = 'rgba(35, 16, 18, 0.88)';
        ctx.fill();
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = '#ff6b6b';
        ctx.stroke();
        ctx.restore();
        bmp._setDirty();

        bmp.fontSize = 15;
        bmp.fontBold = true;
        bmp.outlineColor = 'rgba(0, 0, 0, 0.95)';
        bmp.outlineWidth = 3;
        bmp.textColor = '#ffd166';
        bmp.drawText(message, 8, 2, w - 16, h - 4, 'center');
    };

    Sprite_ArpgSystemNotice.prototype.update = function() {
        Sprite.prototype.update.call(this);
        if ($gameSystem) {
            var nextMsg = $gameSystem.shiftArpgSystemNotice();
            if (nextMsg) {
                this.showNotice(nextMsg);
            }
        }

        if (this._timer > 0) {
            this._timer--;
            if (this._timer <= 24) {
                this.opacity = Math.max(0, Math.floor(255 * (this._timer / 24)));
            }
            if (this._timer <= 0) {
                this.visible = false;
                this.opacity = 0;
            }
        }
    };

    //=========================================================================
    // Sprite_RoDamagePopup：仙境傳說 (RO) 風格拋物線跳字與爆擊紅框爆炸特效
    //=========================================================================
    function Sprite_RoDamagePopup() {
        this.initialize.apply(this, arguments);
    }

    Sprite_RoDamagePopup.prototype = Object.create(Sprite.prototype);
    Sprite_RoDamagePopup.prototype.constructor = Sprite_RoDamagePopup;

    Sprite_RoDamagePopup.prototype.initialize = function(damage, isCrit, x, y, fontSize, mode) {
        Sprite.prototype.initialize.call(this);
        this._damage = damage;
        this._isCrit = !!isCrit;
        this._mode = mode || 'normal';
        this._fontSize = this._isCrit ? Math.round((fontSize || 24) * 1.25) : (fontSize || 24);
        this._duration = this._isCrit ? 48 : 42;
        this._maxDuration = this._duration;

        var dir = Math.random() < 0.5 ? -1 : 1;
        this._vx = this._mode === 'heal' ? 0 : dir * (1.4 + Math.random() * 1.0);
        this._vy = this._mode === 'heal' ? -1.8 : (this._isCrit ? -5.8 : -4.8);
        this._gravity = this._mode === 'heal' ? 0.02 : 0.26;

        this.anchor.x = 0.5;
        this.anchor.y = 0.5;
        this.x = x;
        this.y = y;

        if (this._isCrit) {
            this.scale.x = 1.65;
            this.scale.y = 1.65;
        } else {
            this.scale.x = 0.85;
            this.scale.y = 0.85;
        }

        this.buildRoVisuals();
    };

    Sprite_RoDamagePopup.prototype.buildRoVisuals = function() {
        var text = String(this._damage);
        var textW = Math.max(96, text.length * (this._fontSize * 0.72) + 32);
        var textH = this._fontSize + 20;

        if (this._isCrit) {
            this._bgSprite = new Sprite();
            this._bgSprite.anchor.x = 0.5;
            this._bgSprite.anchor.y = 0.5;
            if (pCritBgImage) {
                this._bgSprite.bitmap = ImageManager.loadPicture(pCritBgImage);
            } else {
                this._bgSprite.bitmap = this.createRoCritBurstBitmap(textW + 34, textH + 26);
            }
            this.addChild(this._bgSprite);
        }

        this._numSprite = new Sprite();
        this._numSprite.anchor.x = 0.5;
        this._numSprite.anchor.y = 0.5;
        this._numSprite.bitmap = this.createRoNumberBitmap(text, textW, textH, this._isCrit, this._mode);
        this.addChild(this._numSprite);
    };

    Sprite_RoDamagePopup.prototype.createRoCritBurstBitmap = function(w, h) {
        var bmp = new Bitmap(w, h);
        var ctx = bmp._context;
        var cx = w / 2;
        var cy = h / 2;
        var spikes = 14;
        var outerRx = (w / 2) - 2;
        var outerRy = (h / 2) - 2;
        var innerRx = outerRx * 0.68;
        var innerRy = outerRy * 0.62;

        ctx.save();
        ctx.beginPath();
        for (var i = 0; i < spikes * 2; i++) {
            var angle = (i * Math.PI) / spikes - Math.PI / 2;
            var isOuter = (i % 2 === 0);
            var jitter = isOuter ? (1.0 + Math.sin(i * 2.3) * 0.1) : 1.0;
            var rx = (isOuter ? outerRx : innerRx) * jitter;
            var ry = (isOuter ? outerRy : innerRy) * jitter;
            var px = cx + Math.cos(angle) * rx;
            var py = cy + Math.sin(angle) * ry;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();

        var grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, outerRx);
        grad.addColorStop(0, '#ff4d2e');
        grad.addColorStop(0.65, '#d91616');
        grad.addColorStop(1, '#8c0808');
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.lineWidth = 2.5;
        ctx.strokeStyle = '#ffdf4d';
        ctx.stroke();
        ctx.restore();

        bmp._setDirty();
        return bmp;
    };

    Sprite_RoDamagePopup.prototype.createRoNumberBitmap = function(text, w, h, isCrit, mode) {
        var bmp = new Bitmap(w, h);
        var ctx = bmp._context;
        var cx = w / 2;
        var cy = h / 2 + 1;

        ctx.save();
        ctx.font = 'bold ' + this._fontSize + 'px GameFont, Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        ctx.lineJoin = 'round';
        ctx.lineWidth = isCrit ? 5 : 4;
        ctx.strokeStyle = '#140808';
        ctx.strokeText(text, cx, cy);

        if (mode === 'heal') {
            ctx.fillStyle = '#4cff72';
        } else if (mode === 'playerHit') {
            ctx.fillStyle = '#ff4242';
        } else if (isCrit) {
            var grad = ctx.createLinearGradient(0, cy - this._fontSize / 2, 0, cy + this._fontSize / 2);
            grad.addColorStop(0, '#ffffff');
            grad.addColorStop(0.45, '#fff380');
            grad.addColorStop(1, '#ffaa00');
            ctx.fillStyle = grad;
        } else {
            ctx.fillStyle = '#ffffff';
        }
        ctx.fillText(text, cx, cy);
        ctx.restore();

        bmp._setDirty();
        return bmp;
    };

    Sprite_RoDamagePopup.prototype.update = function() {
        Sprite.prototype.update.call(this);
        if (this._duration <= 0) return;

        var elapsed = this._maxDuration - this._duration;

        this.x += this._vx;
        this.y += this._vy;
        this._vy += this._gravity;

        if (this._isCrit) {
            if (elapsed < 8) {
                var t = elapsed / 8;
                var s = 1.65 - 0.60 * t;
                this.scale.x = s;
                this.scale.y = s;
            } else {
                this.scale.x = 1.05;
                this.scale.y = 1.05;
            }
        } else {
            if (elapsed < 6) {
                var sNorm = 0.85 + 0.20 * (elapsed / 6);
                this.scale.x = sNorm;
                this.scale.y = sNorm;
            } else if (this.scale.x > 1.0) {
                this.scale.x = Math.max(1.0, this.scale.x - 0.01);
                this.scale.y = this.scale.x;
            }
        }

        if (this._duration <= 12) {
            this.opacity = Math.floor(255 * (this._duration / 12));
        }

        this._duration--;
    };

    Sprite_RoDamagePopup.prototype.isFinished = function() {
        return this._duration <= 0;
    };

    //=========================================================================
    // Game_Actor 擴充：RO 動態 ASPD 計算 & 武器射程分類
    //=========================================================================
    Game_Actor.prototype.getArpgBaseASPD = function() {
        var weapons = this.weapons();
        if (!weapons || weapons.length === 0) {
            return pUnarmedASPD;
        }

        var totalBase = 0;
        var count = 0;
        for (var i = 0; i < weapons.length; i++) {
            var w = weapons[i];
            if (!w) continue;
            var base = pDefaultWeaponASPD;
            if (w.note) {
                var m = w.note.match(/<ARPG_BaseASPD:\s*(\d+(?:\.\d+)?)>/i);
                if (m) {
                    base = Number(m[1]);
                }
            }
            totalBase += base;
            count++;
        }
        return count > 0 ? (totalBase / count) : pUnarmedASPD;
    };

    Game_Actor.prototype.getArpgDexValue = function() {
        if (pDexParamSource === 'hit') {
            return (this.hit || 0) * 100;
        } else if (pDexParamSource === 'mat') {
            return this.mat || 0;
        }
        return this.luk || 0;
    };

    Game_Actor.prototype.getArpgAsdpBonuses = function() {
        var flatAdd = 0;
        var percentRate = 0;

        var objects = this.traitObjects();
        for (var i = 0; i < objects.length; i++) {
            var obj = objects[i];
            if (!obj || !obj.note) continue;

            var addMatch = obj.note.match(/<ARPG_ASPD_Add:\s*([+-]?\d+(?:\.\d+)?)>/i);
            if (addMatch) {
                flatAdd += Number(addMatch[1]);
            }

            var rateMatch = obj.note.match(/<ARPG_ASPD_Rate:\s*([+-]?\d+(?:\.\d+)?)>/i);
            if (rateMatch) {
                percentRate += Number(rateMatch[1]);
            }
        }
        return { flatAdd: flatAdd, percentRate: percentRate };
    };

    Game_Actor.prototype.getArpgASPD = function() {
        var baseASPD = this.getArpgBaseASPD();
        var agi = this.agi || 0;
        var dex = this.getArpgDexValue();

        var statGain = (agi * pAgiAsdpWeight + dex * pDexAsdpWeight) * ((200 - baseASPD) / 100);
        var currentASPD = baseASPD + statGain;

        var bonuses = this.getArpgAsdpBonuses();
        if (bonuses.percentRate !== 0) {
            var rate = Math.max(-100, Math.min(95, bonuses.percentRate)) / 100;
            currentASPD += (200 - currentASPD) * rate;
        }
        currentASPD += bonuses.flatAdd;

        return Math.max(100, Math.min(pMaxASPD, currentASPD));
    };

    Game_Actor.prototype.getArpgAttackInterval = function() {
        var aspd = this.getArpgASPD();
        return Math.max(0.05, (200 - aspd) / 50);
    };

    Game_Actor.prototype.getArpgAttacksPerSec = function() {
        return 1 / this.getArpgAttackInterval();
    };

    Game_Actor.prototype.getArpgCooldownFrames = function() {
        return Math.max(4, Math.round(this.getArpgAttackInterval() * 60));
    };

    Game_Actor.prototype.getArpgWeaponCategory = function() {
        var weapons = this.weapons();
        if (!weapons || weapons.length === 0) {
            return '短距離';
        }

        var maxBase = 1;
        for (var i = 0; i < weapons.length; i++) {
            var w = weapons[i];
            if (!w || !w.note) continue;

            var base = 1;
            var typeMatch = w.note.match(/<ARPG_WeaponType:\s*(短距離|中距離|長距離)>/i);
            var rangeMatch = w.note.match(/<ARPG_Range:\s*(\d+)>/i);

            if (typeMatch) {
                var t = typeMatch[1];
                if (t === '長距離') base = 3;
                else if (t === '中距離') base = 2;
                else base = 1;
            } else if (rangeMatch) {
                var rVal = Number(rangeMatch[1]);
                if (rVal >= 3) base = 3;
                else if (rVal === 2) base = 2;
                else base = 1;
            }

            if (base > maxBase) {
                maxBase = base;
            }
        }

        if (maxBase >= 3) return '長距離';
        if (maxBase === 2) return '中距離';
        return '短距離';
    };

    Game_Actor.prototype.getArpgAttackRange = function() {
        var cat = this.getArpgWeaponCategory();
        if (cat === '短距離') {
            return 1;
        }
        if (cat === '中距離') {
            return 2;
        }

        var maxRange = 3;
        var weapons = this.weapons();
        if (weapons) {
            for (var i = 0; i < weapons.length; i++) {
                var w = weapons[i];
                if (!w || !w.note) continue;

                var bonusRange = 0;
                var skillMatch = w.note.match(/<ARPG_RangeBonusSkill:\s*(\d+)>/i);
                if (skillMatch) {
                    var skillId = Number(skillMatch[1]);
                    if (this.isLearnedSkill(skillId)) {
                        var lv = 1;
                        if (this._skillLevels && this._skillLevels[skillId]) {
                            lv = Number(this._skillLevels[skillId]);
                        }
                        bonusRange += lv;
                    }
                }

                var varMatch = w.note.match(/<ARPG_RangeBonusVar:\s*(\d+)>/i);
                if (varMatch) {
                    var varId = Number(varMatch[1]);
                    bonusRange += Math.max(0, $gameVariables.value(varId));
                }

                bonusRange = Math.min(pMaxBonusRange, bonusRange);
                if (3 + bonusRange > maxRange) {
                    maxRange = 3 + bonusRange;
                }
            }
        }
        return maxRange;
    };

    Game_Actor.prototype.getArpgCritRate = function() {
        var cri = this.cri || 0;
        return cri > 0 ? cri : pDefaultCritRate;
    };

    Game_Actor.prototype.getArpgAttackAnimId = function() {
        var weapons = this.weapons();
        if (weapons && weapons.length > 0 && weapons[0].animationId > 0) {
            return weapons[0].animationId;
        }
        return pAttackAnimId;
    };

    //=========================================================================
    // Game_Event 擴充：血量管理、主動反擊 AI 與技能施放系統
    //=========================================================================
    var _Game_Event_initMembers = Game_Event.prototype.initMembers;
    Game_Event.prototype.initMembers = function() {
        _Game_Event_initMembers.call(this);
        this._arpgMaxHp = 0;
        this._arpgHp = 0;
        this._arpgDead = false;
        this._arpgSelfSwitch = 'A';
        this._arpgHitFlashTimer = 0;
        this._arpgHitFlashMax = pFlashDuration;
        this._arpgPendingPopups = [];

        this._arpgAtk = 15;
        this._arpgMat = 15;
        this._arpgEnemyRange = 1;
        this._arpgEnemyCooldown = 90;
        this._arpgEnemyCooldownTimer = 0;
        this._arpgAggroRange = 0;
        this._arpgProvoked = false;
        this._arpgSkillIds = [];
        this._arpgMoveTimer = 0;
        this._arpgAttackMotionCount = 0;
    };

    var _Game_Event_setupPage = Game_Event.prototype.setupPage;
    Game_Event.prototype.setupPage = function() {
        _Game_Event_setupPage.call(this);
        this.setupArpgData();
    };

    Game_Event.prototype.setupArpgData = function() {
        if (!this.event()) return;
        var note = this.event().note || '';
        var hpMatch = note.match(/<ARPG_HP:\s*(\d+)>/i);
        var switchMatch = note.match(/<ARPG_SelfSwitch:\s*([A-D])>/i);
        var atkMatch = note.match(/<ARPG_Atk:\s*(\d+)>/i);
        var matMatch = note.match(/<ARPG_Mat:\s*(\d+)>/i);
        var rangeMatch = note.match(/<ARPG_Range:\s*(\d+)>/i);
        var cdMatch = note.match(/<ARPG_Cooldown:\s*(\d+)>/i);
        var aggroMatch = note.match(/<ARPG_Aggro:\s*(\d+)>/i);
        var skillsMatch = note.match(/<ARPG_Skills:\s*([\d,\s]+)>/i);

        if (hpMatch) {
            if (this._arpgMaxHp === 0) {
                this._arpgMaxHp = Number(hpMatch[1]);
                this._arpgHp = this._arpgMaxHp;
                this._arpgDead = false;
                this._arpgProvoked = false;
            }
        } else {
            this._arpgMaxHp = 0;
        }

        if (switchMatch) this._arpgSelfSwitch = switchMatch[1].toUpperCase();
        if (atkMatch) this._arpgAtk = Number(atkMatch[1]);
        if (matMatch) this._arpgMat = Number(matMatch[1]);
        else if (atkMatch) this._arpgMat = Number(atkMatch[1]);
        if (rangeMatch) this._arpgEnemyRange = Math.max(1, Number(rangeMatch[1]));
        if (cdMatch) this._arpgEnemyCooldown = Math.max(15, Number(cdMatch[1]));
        if (aggroMatch) this._arpgAggroRange = Number(aggroMatch[1]);

        if (skillsMatch) {
            this._arpgSkillIds = skillsMatch[1]
                .split(',')
                .map(function(s) { return Number(s.trim()); })
                .filter(function(n) { return n > 0; });
        } else {
            this._arpgSkillIds = [];
        }
    };

    var _Game_Event_update = Game_Event.prototype.update;
    Game_Event.prototype.update = function() {
        _Game_Event_update.call(this);
        if (this._arpgHitFlashTimer > 0) {
            this._arpgHitFlashTimer--;
        }
        if (this._arpgAttackMotionCount > 0) {
            this._arpgAttackMotionCount--;
        }
        if (this.isArpgTarget() && !$gameMap.isEventRunning()) {
            this.updateArpgEnemyAI();
        }
    };

    Game_Event.prototype.isArpgTarget = function() {
        return this._arpgMaxHp > 0 && !this._arpgDead && this.page() !== null;
    };

    Game_Event.prototype.updateArpgEnemyAI = function() {
        if (this._arpgEnemyCooldownTimer > 0) {
            this._arpgEnemyCooldownTimer--;
        }
        if (this._arpgMoveTimer > 0) {
            this._arpgMoveTimer--;
        }

        var dx = Math.abs(this.x - $gamePlayer.x);
        var dy = Math.abs(this.y - $gamePlayer.y);
        var dist = Math.max(dx, dy);

        if (!this._arpgProvoked && this._arpgAggroRange > 0 && dist <= this._arpgAggroRange) {
            this._arpgProvoked = true;
        }

        if (!this._arpgProvoked) return;

        if (dist <= this._arpgEnemyRange) {
            this.turnTowardPlayer();
            if (this._arpgEnemyCooldownTimer <= 0 && !this.isMoving()) {
                this.performArpgEnemySkillAttack();
            }
        } else {
            if (!this.isMoving() && this._arpgMoveTimer <= 0) {
                this.moveTowardPlayer();
                this._arpgMoveTimer = 18;
            }
        }
    };

    Game_Event.prototype.performArpgEnemySkillAttack = function() {
        this._arpgEnemyCooldownTimer = this._arpgEnemyCooldown;
        this._arpgAttackMotionCount = 10;

        var leader = $gameParty.leader();
        if (!leader || leader.isDead()) return;

        var skill = null;
        if (this._arpgSkillIds.length > 0) {
            var randIdx = Math.floor(Math.random() * this._arpgSkillIds.length);
            var skillId = this._arpgSkillIds[randIdx];
            skill = $dataSkills[skillId];
        }

        var animId = pEnemyDefaultAnimId;
        var damage = this._arpgAtk;

        if (skill) {
            if (skill.animationId > 0) {
                animId = skill.animationId;
            }
            damage = this.evaluateArpgSkillDamage(skill, leader);
        } else {
            damage = Math.max(1, Math.round(this._arpgAtk - leader.def * 0.5));
        }

        var variance = 0.9 + Math.random() * 0.2;
        damage = Math.max(1, Math.round(damage * variance));

        $gamePlayer.requestAnimation(animId);
        $gamePlayer.takeArpgDamageFromEnemy(damage);
    };

    Game_Event.prototype.evaluateArpgSkillDamage = function(skill, targetActor) {
        if (!skill || !skill.damage || skill.damage.type === 0) {
            return Math.max(1, this._arpgAtk);
        }
        try {
            var a = {
                atk: this._arpgAtk,
                mat: this._arpgMat,
                def: 10,
                mdf: 10,
                agi: 10,
                luk: 10,
                level: 1,
                hp: this._arpgHp,
                mhp: this._arpgMaxHp
            };
            var b = targetActor;
            var v = $gameVariables._data;
            var value = Math.max(0, eval(skill.damage.formula));
            if (skill.damage.elementId > 0) {
                value *= targetActor.elementRate(skill.damage.elementId);
            }
            return Math.max(1, Math.round(value));
        } catch (e) {
            return Math.max(1, this._arpgAtk);
        }
    };

    var _Game_Event_shiftY = Game_Event.prototype.shiftY;
    Game_Event.prototype.shiftY = function() {
        var shift = _Game_Event_shiftY.call(this);
        if (this._arpgAttackMotionCount > 0) {
            if (this.direction() === 2) shift += 5;
            if (this.direction() === 8) shift -= 5;
        }
        return shift;
    };

    Game_Event.prototype.takeArpgDamage = function(amount, animId, isCrit, cooldownFrames) {
        if (!this.isArpgTarget()) return;
        var actualDamage = Math.max(1, Math.floor(amount));
        this._arpgHp = Math.max(0, this._arpgHp - actualDamage);
        this._arpgProvoked = true;

        var flashFrames = Math.min(pFlashDuration, Math.max(4, Math.floor((cooldownFrames || 24) * 0.65)));
        this._arpgHitFlashMax = flashFrames;
        this._arpgHitFlashTimer = flashFrames;

        this._arpgPendingPopups.push({ damage: actualDamage, isCrit: !!isCrit, mode: 'normal' });
        this.requestAnimation(animId || pAttackAnimId);

        if (this._arpgHp <= 0) {
            this._arpgDead = true;
            var key = [this._mapId, this._eventId, this._arpgSelfSwitch];
            $gameSelfSwitches.setValue(key, true);
            if ($gamePlayer.arpgTarget() === this) {
                $gamePlayer.clearArpgTarget();
            }
        }
    };

    //=========================================================================
    // Game_Player 擴充：虛擬搖桿控制、快捷鍵施放技能/物品、地面魔法陣取消與武器扇形/直線攻擊
    //=========================================================================
    var _Game_Player_initMembers = Game_Player.prototype.initMembers;
    Game_Player.prototype.initMembers = function() {
        _Game_Player_initMembers.call(this);
        this._arpgTargetEventId = 0;
        this._arpgCooldownTimer = 0;
        this._arpgAttackMotionCount = 0;
        this._arpgHitFlashTimer = 0;
        this._arpgPendingPopups = [];
        this._arpgJoyDir = 0;
        this._arpgPendingMagicCast = null;
    };

    Game_Player.prototype.setArpgJoystickDirection = function(dir) {
        this._arpgJoyDir = dir;
        if (dir > 0) {
            this.clearArpgTarget();
            $gameTemp.clearDestination();
        }
    };

    var _Game_Player_moveByInput = Game_Player.prototype.moveByInput;
    Game_Player.prototype.moveByInput = function() {
        if (!this.isMoving() && this.canMove() && this._arpgJoyDir > 0) {
            var d = this._arpgJoyDir;
            if (d === 2 || d === 4 || d === 6 || d === 8) {
                this.moveStraight(d);
            } else if (d === 1) {
                this.moveDiagonally(4, 2);
            } else if (d === 3) {
                this.moveDiagonally(6, 2);
            } else if (d === 7) {
                this.moveDiagonally(4, 8);
            } else if (d === 9) {
                this.moveDiagonally(6, 8);
            }
            return;
        }
        _Game_Player_moveByInput.call(this);
    };

    Game_Player.prototype.takeArpgDamageFromEnemy = function(damage) {
        var leader = $gameParty.leader();
        if (!leader) return;

        var actualDamage = Math.max(1, Math.floor(damage));
        leader.gainHp(-actualDamage);
        this._arpgHitFlashTimer = pFlashDuration;
        this._arpgPendingPopups.push({ damage: actualDamage, isCrit: false, mode: 'playerHit' });

        if (leader.isDead()) {
            this.clearArpgTarget();
            this.cancelArpgPendingMagicCast(false);
            if ($gameParty.isAllDead()) {
                SceneManager.goto(Scene_Gameover);
            }
        }
    };

    Game_Player.prototype.setArpgTarget = function(event) {
        if (event && event.isArpgTarget()) {
            this._arpgTargetEventId = event.eventId();
        } else {
            this.clearArpgTarget();
        }
    };

    Game_Player.prototype.clearArpgTarget = function() {
        this._arpgTargetEventId = 0;
    };

    Game_Player.prototype.arpgTarget = function() {
        if (this._arpgTargetEventId <= 0) return null;
        var ev = $gameMap.event(this._arpgTargetEventId);
        if (!ev || !ev.isArpgTarget()) {
            this.clearArpgTarget();
            return null;
        }
        return ev;
    };

    Game_Player.prototype.findNearestArpgTarget = function(maxSearchDist) {
        var events = $gameMap.events();
        var best = null;
        var minDist = maxSearchDist || 9999;

        for (var i = 0; i < events.length; i++) {
            var ev = events[i];
            if (!ev || !ev.isArpgTarget()) continue;
            var dist = Math.hypot(this.x - ev.x, this.y - ev.y);
            if (dist <= minDist) {
                minDist = dist;
                best = ev;
            }
        }
        return best;
    };

    Game_Player.prototype.findTargetsInWeaponZone = function(dir, weaponCat, lineRange) {
        var results = [];
        var events = $gameMap.events();
        for (var i = 0; i < events.length; i++) {
            var ev = events[i];
            if (!ev || !ev.isArpgTarget()) continue;
            if (isTileInArpgWeaponZone(this.x, this.y, ev.x, ev.y, dir, weaponCat, lineRange)) {
                results.push(ev);
            }
        }
        return results;
    };

    Game_Player.prototype.getDefaultMagicCircleTile = function() {
        var target = this.arpgTarget();
        if (target) {
            return { x: target.x, y: target.y };
        }
        var dx = 0;
        var dy = 0;
        var dir = this.direction();
        if (dir === 6) dx = 2;
        else if (dir === 4) dx = -2;
        else if (dir === 2) dy = 2;
        else if (dir === 8) dy = -2;

        var tx = Math.max(0, Math.min($gameMap.width() - 1, this.x + dx));
        var ty = Math.max(0, Math.min($gameMap.height() - 1, this.y + dy));
        return { x: tx, y: ty };
    };

    Game_Player.prototype.beginArpgMagicCircleCast = function(slotIndex0Based, skill) {
        var tile = this.getDefaultMagicCircleTile();
        var isAll = skill.scope === 2;
        this._arpgPendingMagicCast = {
            slotIndex: slotIndex0Based,
            skill: skill,
            mapX: tile.x,
            mapY: tile.y,
            placedOnce: false
        };
        if (SceneManager._scene && SceneManager._scene.setArpgMagicCircle) {
            SceneManager._scene.setArpgMagicCircle(tile.x, tile.y, isAll);
        }
        $gameSystem.pushArpgSystemNotice('魔法陣已展開：再次點擊施放，右鍵／取消可撤銷');
    };

    Game_Player.prototype.cancelArpgPendingMagicCast = function(showNotice) {
        if (!this._arpgPendingMagicCast) return false;
        this._arpgPendingMagicCast = null;
        if (SceneManager._scene && SceneManager._scene.clearArpgMagicCircle) {
            SceneManager._scene.clearArpgMagicCircle();
        }
        if (showNotice !== false && $gameSystem) {
            $gameSystem.pushArpgSystemNotice('系統提醒：已取消魔法陣施放');
        }
        return true;
    };

    Game_Player.prototype.updateArpgMagicCircleHover = function(mapX, mapY) {
        var pending = this._arpgPendingMagicCast;
        if (!pending) return;
        if ($gameMap.isValid(mapX, mapY)) {
            pending.mapX = mapX;
            pending.mapY = mapY;
            if (SceneManager._scene && SceneManager._scene.updateArpgMagicCircleTile) {
                SceneManager._scene.updateArpgMagicCircleTile(mapX, mapY);
            }
        }
    };

    Game_Player.prototype.handleArpgMagicCircleMapClick = function(mapX, mapY) {
        var pending = this._arpgPendingMagicCast;
        if (!pending) return false;

        if ($gameMap.isValid(mapX, mapY) && !pending.placedOnce && (pending.mapX !== mapX || pending.mapY !== mapY)) {
            pending.mapX = mapX;
            pending.mapY = mapY;
            pending.placedOnce = true;
            if (SceneManager._scene && SceneManager._scene.updateArpgMagicCircleTile) {
                SceneManager._scene.updateArpgMagicCircleTile(mapX, mapY);
            }
            $gameSystem.pushArpgSystemNotice('已定位魔法陣，再次點擊施放（右鍵可取消）');
            return true;
        }

        if ($gameMap.isValid(mapX, mapY)) {
            pending.mapX = mapX;
            pending.mapY = mapY;
        }
        this.executeArpgPendingMagicCast();
        return true;
    };

    Game_Player.prototype.executeArpgPendingMagicCast = function() {
        var pending = this._arpgPendingMagicCast;
        if (!pending) return;

        var slotIndex0Based = pending.slotIndex;
        var skill = pending.skill;
        var centerX = pending.mapX;
        var centerY = pending.mapY;

        this.cancelArpgPendingMagicCast(false);

        var hotkeys = $gameSystem.getArpgHotkeys();
        var slot = hotkeys[slotIndex0Based];
        var leader = $gameParty.leader();
        if (!slot || !skill || !leader || leader.isDead()) return;

        if (!leader.canPaySkillCost(skill)) {
            this.notifyInsufficientSkillCost(leader, skill);
            return;
        }

        var allTargets = $gameMap.events().filter(function(ev) {
            return ev && ev.isArpgTarget();
        });

        if (allTargets.length === 0) {
            SoundManager.playBuzzer();
            $gameSystem.pushArpgSystemNotice('系統提醒：附近沒有可攻擊目標');
            return;
        }

        leader.paySkillCost(skill);
        this._arpgAttackMotionCount = 10;

        var hitList = [];
        if (skill.scope === 2) {
            hitList = allTargets.slice();
        } else if (skill.scope >= 4 && skill.scope <= 6) {
            var maxHits = skill.scope === 4 ? 2 : (skill.scope === 5 ? 3 : 4);
            var pool = allTargets.slice();
            pool.sort(function(a, b) {
                return Math.hypot(a.x - centerX, a.y - centerY) - Math.hypot(b.x - centerX, b.y - centerY);
            });
            hitList = pool.slice(0, Math.min(maxHits, pool.length));
        } else {
            hitList = allTargets.filter(function(ev) {
                return Math.hypot(ev.x - centerX, ev.y - centerY) <= 3.2;
            });
            if (hitList.length === 0) {
                hitList = [allTargets[0]];
            }
        }

        var animId = skill.animationId > 0 ? skill.animationId : leader.getArpgAttackAnimId();
        for (var i = 0; i < hitList.length; i++) {
            var ev = hitList[i];
            var dmg = this.evaluateActorSkillValue(skill, leader, leader);
            var variance = 0.9 + Math.random() * 0.2;
            dmg = Math.max(1, Math.round(dmg * variance));

            var isCrit = (skill.damage.critical && Math.random() < leader.getArpgCritRate());
            if (isCrit) {
                dmg = Math.max(1, Math.round(dmg * pCritMultiplier));
            }
            ev.takeArpgDamage(dmg, animId, isCrit, 24);
        }

        slot.cd = pSkillCooldownFrames;
        slot.maxCd = pSkillCooldownFrames;
    };

    Game_Player.prototype.triggerArpgMainAttack = function() {
        if (this._arpgPendingMagicCast) {
            this.executeArpgPendingMagicCast();
            return;
        }

        var leader = $gameParty.leader();
        var weaponCat = leader ? leader.getArpgWeaponCategory() : '短距離';
        var lineRange = leader ? leader.getArpgAttackRange() : 3;

        var target = this.arpgTarget();
        if (target) {
            if (this.isInArpgAttackRange(target)) {
                $gameTemp.clearDestination();
                if (!this.isMoving()) {
                    this.turnTowardCharacter(target);
                    if (this._arpgCooldownTimer <= 0) {
                        this.performArpgAttack(target);
                    }
                }
            } else {
                var tile = this.findBestAttackTile(target);
                if (tile) {
                    $gameTemp.setDestination(tile.x, tile.y);
                } else {
                    $gameTemp.setDestination(target.x, target.y);
                }
            }
            return;
        }

        var zoneTargets = this.findTargetsInWeaponZone(this.direction(), weaponCat, lineRange);
        if (zoneTargets.length > 0) {
            if (!this.isMoving() && this._arpgCooldownTimer <= 0) {
                this.performArpgAttack(zoneTargets[0]);
            }
            return;
        }

        var nearest = this.findNearestArpgTarget(20);
        if (!nearest) {
            if (!this.isMoving() && this._arpgCooldownTimer <= 0) {
                this.performArpgAttack(null);
            }
            return;
        }

        this.setArpgTarget(nearest);
        if (this.isInArpgAttackRange(nearest)) {
            $gameTemp.clearDestination();
            if (!this.isMoving()) {
                this.turnTowardCharacter(nearest);
                if (this._arpgCooldownTimer <= 0) {
                    this.performArpgAttack(nearest);
                }
            }
        } else {
            var bestTile = this.findBestAttackTile(nearest);
            if (bestTile) {
                $gameTemp.setDestination(bestTile.x, bestTile.y);
            } else {
                $gameTemp.setDestination(nearest.x, nearest.y);
            }
        }
    };

    Game_Player.prototype.notifyInsufficientSkillCost = function(leader, skill) {
        var mpCost = leader.skillMpCost(skill);
        var tpCost = leader.skillTpCost(skill);
        var lackMp = leader.mp < mpCost;
        var lackTp = leader.tp < tpCost;

        SoundManager.playBuzzer();
        if (lackMp && lackTp) {
            $gameSystem.pushArpgSystemNotice('系統提醒：MP 與 TP 不足');
        } else if (lackMp) {
            $gameSystem.pushArpgSystemNotice('系統提醒：MP 不足');
        } else if (lackTp) {
            $gameSystem.pushArpgSystemNotice('系統提醒：TP 不足');
        } else {
            $gameSystem.pushArpgSystemNotice('系統提醒：技能消耗不足');
        }
    };

    Game_Player.prototype.triggerArpgHotkey = function(slotIndex0Based) {
        if (this._arpgPendingMagicCast && this._arpgPendingMagicCast.slotIndex === slotIndex0Based) {
            this.executeArpgPendingMagicCast();
            return;
        }

        var hotkeys = $gameSystem.getArpgHotkeys();
        var slot = hotkeys[slotIndex0Based];
        if (!slot || slot.type === 'none' || slot.id <= 0) return;

        if (slot.cd > 0) {
            SoundManager.playBuzzer();
            return;
        }

        var leader = $gameParty.leader();
        if (!leader || leader.isDead()) return;

        if (slot.type === 'skill') {
            var skill = $dataSkills[slot.id];
            if (!skill) return;

            if (!leader.canPaySkillCost(skill)) {
                this.notifyInsufficientSkillCost(leader, skill);
                return;
            }

            var isSelfOrHeal = [7, 8, 9, 10, 11].indexOf(skill.scope) >= 0 || skill.damage.type === 3 || skill.damage.type === 4;

            if (isSelfOrHeal) {
                leader.paySkillCost(skill);
                var healVal = this.evaluateActorSkillValue(skill, leader, leader);
                if (skill.damage.type === 3) {
                    leader.gainHp(healVal);
                    this._arpgPendingPopups.push({ damage: '+' + healVal, isCrit: false, mode: 'heal' });
                } else if (skill.damage.type === 4) {
                    leader.gainMp(healVal);
                }
                if (skill.animationId > 0) {
                    this.requestAnimation(skill.animationId);
                }
                slot.cd = pSkillCooldownFrames;
                slot.maxCd = pSkillCooldownFrames;
                return;
            }

            var isMagic = isArpgMagicSkill(skill);
            var isMultiOrAll = isArpgMultiOrAllSkill(skill);

            if (isMultiOrAll) {
                this.beginArpgMagicCircleCast(slotIndex0Based, skill);
                return;
            }

            var target = this.arpgTarget();
            if (!target) {
                target = this.findNearestArpgTarget(isMagic ? 9999 : 12);
            }

            if (!target) {
                SoundManager.playBuzzer();
                $gameSystem.pushArpgSystemNotice('系統提醒：附近沒有可攻擊目標');
                return;
            }

            if (!isMagic && !this.isInArpgAttackRange(target)) {
                this.setArpgTarget(target);
                var bestTile = this.findBestAttackTile(target);
                if (bestTile) {
                    $gameTemp.setDestination(bestTile.x, bestTile.y);
                } else {
                    $gameTemp.setDestination(target.x, target.y);
                }
                return;
            }

            this.setArpgTarget(target);
            this.turnTowardCharacter(target);

            leader.paySkillCost(skill);
            this._arpgAttackMotionCount = 10;

            var dmg = this.evaluateActorSkillValue(skill, leader, leader);
            var variance = 0.9 + Math.random() * 0.2;
            dmg = Math.max(1, Math.round(dmg * variance));

            var isCrit = (skill.damage.critical && Math.random() < leader.getArpgCritRate());
            if (isCrit) {
                dmg = Math.max(1, Math.round(dmg * pCritMultiplier));
            }

            var animId = skill.animationId > 0 ? skill.animationId : leader.getArpgAttackAnimId();
            target.takeArpgDamage(dmg, animId, isCrit, 24);

            slot.cd = pSkillCooldownFrames;
            slot.maxCd = pSkillCooldownFrames;
        } else if (slot.type === 'item') {
            var item = $dataItems[slot.id];
            if (!item || !$gameParty.hasItem(item)) {
                SoundManager.playBuzzer();
                $gameSystem.pushArpgSystemNotice('系統提醒：物品數量不足');
                return;
            }

            var action = new Game_Action(leader);
            action.setItemObject(item);
            if (!action.testApply(leader)) {
                SoundManager.playBuzzer();
                return;
            }

            var prevHp = leader.hp;
            action.apply(leader);
            leader.consumeItem(item);

            var healed = leader.hp - prevHp;
            if (healed > 0) {
                this._arpgPendingPopups.push({ damage: '+' + healed, isCrit: false, mode: 'heal' });
            }

            if (item.animationId > 0) {
                this.requestAnimation(item.animationId);
            } else {
                SoundManager.playUseItem();
            }

            slot.cd = 30;
            slot.maxCd = 30;
        }
    };

    Game_Player.prototype.evaluateActorSkillValue = function(skill, user, target) {
        if (!skill || !skill.damage || skill.damage.type === 0) {
            return Math.max(1, user.atk);
        }
        try {
            var a = user;
            var b = target;
            var v = $gameVariables._data;
            var value = Math.max(0, eval(skill.damage.formula));
            return Math.max(1, Math.round(value));
        } catch (e) {
            return Math.max(1, user.atk);
        }
    };

    Game_Player.prototype.arpgAttackRange = function() {
        var leader = $gameParty.leader();
        return leader ? leader.getArpgAttackRange() : 1;
    };

    Game_Player.prototype.isInArpgAttackRange = function(target) {
        var leader = $gameParty.leader();
        var weaponCat = leader ? leader.getArpgWeaponCategory() : '短距離';
        var lineRange = leader ? leader.getArpgAttackRange() : 3;
        var dirs = [2, 4, 6, 8];
        for (var i = 0; i < dirs.length; i++) {
            if (isTileInArpgWeaponZone(this.x, this.y, target.x, target.y, dirs[i], weaponCat, lineRange)) {
                return true;
            }
        }
        return false;
    };

    Game_Player.prototype.findBestAttackTile = function(target) {
        var leader = $gameParty.leader();
        var weaponCat = leader ? leader.getArpgWeaponCategory() : '短距離';
        var lineRange = leader ? leader.getArpgAttackRange() : 3;
        var searchRadius = weaponCat === '長距離' ? lineRange : (weaponCat === '中距離' ? 2 : 1);

        var bestTile = null;
        var minDist = 9999;
        var dirs = [2, 4, 6, 8];

        for (var dx = -searchRadius; dx <= searchRadius; dx++) {
            for (var dy = -searchRadius; dy <= searchRadius; dy++) {
                if (dx === 0 && dy === 0) continue;
                var tx = target.x + dx;
                var ty = target.y + dy;

                var canHitFromTile = false;
                for (var dIdx = 0; dIdx < dirs.length; dIdx++) {
                    if (isTileInArpgWeaponZone(tx, ty, target.x, target.y, dirs[dIdx], weaponCat, lineRange)) {
                        canHitFromTile = true;
                        break;
                    }
                }
                if (!canHitFromTile) continue;

                if (tx === this.x && ty === this.y) {
                    return { x: tx, y: ty };
                }

                if ($gameMap.isValid(tx, ty) && !this.isCollidedWithCharacters(tx, ty)) {
                    var canPass = $gameMap.isPassable(tx, ty, 2) ||
                                  $gameMap.isPassable(tx, ty, 4) ||
                                  $gameMap.isPassable(tx, ty, 6) ||
                                  $gameMap.isPassable(tx, ty, 8);
                    if (canPass) {
                        var dist = $gameMap.distance(this.x, this.y, tx, ty);
                        if (dist < minDist) {
                            minDist = dist;
                            bestTile = { x: tx, y: ty };
                        }
                    }
                }
            }
        }
        return bestTile;
    };

    var _Game_Player_update = Game_Player.prototype.update;
    Game_Player.prototype.update = function(sceneActive) {
        _Game_Player_update.call(this, sceneActive);
        if (this._arpgHitFlashTimer > 0) {
            this._arpgHitFlashTimer--;
        }
        if (sceneActive) {
            this.updateArpgCombat();
            this.updateArpgKeyboardHotkeys();
        }
    };

    Game_Player.prototype.updateArpgKeyboardHotkeys = function() {
        if ($gameMap.isEventRunning()) return;
        if (this._arpgPendingMagicCast && Input.isTriggered('cancel')) {
            SoundManager.playCancel();
            this.cancelArpgPendingMagicCast(true);
            Input.clear();
            return;
        }
        if ($gameSystem.getArpgUiMode() === 'pc') {
            if (Input.isTriggered('arpg_pc_attack') || Input.isRepeated('arpg_pc_attack')) {
                this.triggerArpgMainAttack();
            }
        }
        if (Input.isTriggered('arpg_slot1')) this.triggerArpgHotkey(0);
        if (Input.isTriggered('arpg_slot2')) this.triggerArpgHotkey(1);
        if (Input.isTriggered('arpg_slot3')) this.triggerArpgHotkey(2);
        if (Input.isTriggered('arpg_slot4')) this.triggerArpgHotkey(3);
        if (Input.isTriggered('arpg_hotkey_menu')) {
            SoundManager.playOk();
            SceneManager.push(Scene_ArpgHotkey);
        }
        if (Input.isTriggered('arpg_toggle_preview')) {
            var enabled = $gameSystem.toggleArpgZonePreview();
            SoundManager.playOk();
            $gameSystem.pushArpgSystemNotice('系統提醒：攻擊範圍預覽' + (enabled ? '已開啟' : '已關閉'));
        }
    };

    Game_Player.prototype.updateArpgCombat = function() {
        if (this._arpgCooldownTimer > 0) {
            this._arpgCooldownTimer--;
        }
        if (this._arpgAttackMotionCount > 0) {
            this._arpgAttackMotionCount--;
        }

        var target = this.arpgTarget();
        if (!target) return;

        if (this.isInArpgAttackRange(target)) {
            $gameTemp.clearDestination();
            this.turnTowardCharacter(target);

            if (this._arpgCooldownTimer <= 0 && !this.isMoving()) {
                this.performArpgAttack(target);
            }
        } else {
            if (!this.isMoving()) {
                var tile = this.findBestAttackTile(target);
                if (tile) {
                    $gameTemp.setDestination(tile.x, tile.y);
                } else {
                    $gameTemp.setDestination(target.x, target.y);
                }
            }
        }
    };

    Game_Player.prototype.performArpgAttack = function(primaryTarget) {
        var leader = $gameParty.leader();
        var cooldownFrames = leader ? leader.getArpgCooldownFrames() : 48;
        var weaponCat = leader ? leader.getArpgWeaponCategory() : '短距離';
        var lineRange = leader ? leader.getArpgAttackRange() : 3;

        this._arpgCooldownTimer = cooldownFrames;
        this._arpgAttackMotionCount = Math.min(12, Math.max(5, Math.floor(cooldownFrames * 0.45)));

        var animId = pAttackAnimId;
        var critRate = pDefaultCritRate;
        if (leader) {
            animId = leader.getArpgAttackAnimId();
            critRate = leader.getArpgCritRate();
        }

        this.requestAnimation(animId);
        if (SceneManager._scene && SceneManager._scene.spawnArpgWeaponZoneEffect) {
            SceneManager._scene.spawnArpgWeaponZoneEffect(this, this.direction(), weaponCat, lineRange);
        }

        var hitTargets = this.findTargetsInWeaponZone(this.direction(), weaponCat, lineRange);
        if (hitTargets.length === 0 && primaryTarget && primaryTarget.isArpgTarget() && this.isInArpgAttackRange(primaryTarget)) {
            hitTargets = [primaryTarget];
        }

        if (hitTargets.length === 0) {
            SoundManager.playMiss();
            return;
        }

        for (var i = 0; i < hitTargets.length; i++) {
            var ev = hitTargets[i];
            var damage = pBaseDamage;
            if (leader && damage <= 0) {
                damage = Math.max(1, leader.atk);
            }
            var variance = 0.9 + Math.random() * 0.2;
            damage = Math.max(1, Math.round(damage * variance));

            var isCrit = Math.random() < critRate;
            if (isCrit) {
                damage = Math.max(1, Math.round(damage * pCritMultiplier));
            }

            ev.takeArpgDamage(damage, animId, isCrit, cooldownFrames);
        }
    };

    var _Game_Player_shiftY = Game_Player.prototype.shiftY;
    Game_Player.prototype.shiftY = function() {
        var shift = _Game_Player_shiftY.call(this);
        if (this._arpgAttackMotionCount > 0) {
            if (this.direction() === 2) shift += 6;
            if (this.direction() === 8) shift -= 6;
        }
        return shift;
    };

    var _Game_CharacterBase_screenX = Game_CharacterBase.prototype.screenX;
    Game_CharacterBase.prototype.screenX = function() {
        var x = _Game_CharacterBase_screenX.call(this);
        if (this === $gamePlayer && this._arpgAttackMotionCount > 0) {
            if (this.direction() === 4) x -= 6;
            if (this.direction() === 6) x += 6;
        }
        if (this instanceof Game_Event && this._arpgAttackMotionCount > 0) {
            if (this.direction() === 4) x -= 5;
            if (this.direction() === 6) x += 5;
        }
        return x;
    };

    //=========================================================================
    // HUD 元件 1：左上角玩家即時 HP / MP / TP 條與快捷設定按鈕
    //=========================================================================
    function Sprite_ArpgPlayerHud() {
        this.initialize.apply(this, arguments);
    }

    Sprite_ArpgPlayerHud.prototype = Object.create(Sprite.prototype);
    Sprite_ArpgPlayerHud.prototype.constructor = Sprite_ArpgPlayerHud;

    Sprite_ArpgPlayerHud.prototype.initialize = function() {
        Sprite.prototype.initialize.call(this);
        this.x = 22;
        this.y = 16;
        this._hudWidth = 242;
        this._hudHeight = 86;
        this._lastStateHash = '';

        this.bitmap = new Bitmap(this._hudWidth, this._hudHeight);
        this._cfgBtnRect = { x: 170, y: 6, w: 66, h: 22 };
    };

    Sprite_ArpgPlayerHud.prototype.isPointInsideConfigBtn = function(screenX, screenY) {
        if (!this.visible) return false;
        var lx = screenX - this.x;
        var ly = screenY - this.y;
        var r = this._cfgBtnRect;
        return lx >= r.x && lx <= r.x + r.w && ly >= r.y && ly <= r.y + r.h;
    };

    Sprite_ArpgPlayerHud.prototype.isPointInsideHud = function(screenX, screenY) {
        if (!this.visible) return false;
        return screenX >= this.x && screenX <= this.x + this._hudWidth &&
               screenY >= this.y && screenY <= this.y + this._hudHeight;
    };

    Sprite_ArpgPlayerHud.prototype.update = function() {
        Sprite.prototype.update.call(this);
        this.visible = pShowPlayerHud && !$gameMap.isEventRunning();
        if (!this.visible) return;

        var leader = $gameParty.leader();
        if (!leader) return;

        var tpVal = Math.floor(leader.tp || 0);
        var maxTpVal = Math.max(1, leader.maxTp ? leader.maxTp() : 100);
        var aspdStr = leader.getArpgASPD().toFixed(0);
        var hash = [
            leader.name(),
            leader.level,
            leader.hp,
            leader.mhp,
            leader.mp,
            leader.mmp,
            tpVal,
            maxTpVal,
            aspdStr
        ].join(':');

        if (this._lastStateHash !== hash) {
            this._lastStateHash = hash;
            this.redrawHud(leader, tpVal, maxTpVal, aspdStr);
        }
    };

    Sprite_ArpgPlayerHud.prototype.redrawHud = function(leader, tpVal, maxTpVal, aspdStr) {
        var bmp = this.bitmap;
        var ctx = bmp._context;
        var w = this._hudWidth;
        var h = this._hudHeight;

        bmp.clear();
        ctx.save();

        this.roundRectPath(ctx, 0, 0, w, h, 8);
        ctx.fillStyle = 'rgba(15, 20, 30, 0.74)';
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = 'rgba(180, 205, 240, 0.55)';
        ctx.stroke();

        ctx.font = 'bold 14px GameFont, Arial, sans-serif';
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('Lv.' + leader.level + ' ' + leader.name(), 10, 17);

        var r = this._cfgBtnRect;
        this.roundRectPath(ctx, r.x, r.y, r.w, r.h, 5);
        ctx.fillStyle = 'rgba(52, 95, 165, 0.85)';
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.strokeStyle = '#90caf9';
        ctx.stroke();

        ctx.font = 'bold 12px GameFont, Arial, sans-serif';
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.fillText('快捷設定', r.x + r.w / 2, r.y + r.h / 2 + 1);

        var barX = 36;
        var barW = 140;

        var hpRate = leader.mhp > 0 ? Math.max(0, Math.min(1, leader.hp / leader.mhp)) : 0;
        var hpColor = hpRate <= 0.25 ? '#ff4d4d' : (hpRate <= 0.5 ? '#ffca28' : '#2ecc71');
        ctx.font = 'bold 12px GameFont, Arial, sans-serif';
        ctx.fillStyle = '#ff8a80';
        ctx.textAlign = 'left';
        ctx.fillText('HP', 10, 36);

        ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
        ctx.fillRect(barX, 30, barW, 11);
        if (hpRate > 0) {
            ctx.fillStyle = hpColor;
            ctx.fillRect(barX + 1, 31, Math.floor((barW - 2) * hpRate), 9);
        }
        ctx.font = 'bold 11px GameFont, Arial, sans-serif';
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.fillText(leader.hp + '/' + leader.mhp, barX + barW / 2, 36);

        var mpRate = leader.mmp > 0 ? Math.max(0, Math.min(1, leader.mp / leader.mmp)) : 0;
        ctx.font = 'bold 12px GameFont, Arial, sans-serif';
        ctx.fillStyle = '#82b1ff';
        ctx.textAlign = 'left';
        ctx.fillText('MP', 10, 52);

        ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
        ctx.fillRect(barX, 46, barW, 11);
        if (mpRate > 0) {
            ctx.fillStyle = '#2979ff';
            ctx.fillRect(barX + 1, 47, Math.floor((barW - 2) * mpRate), 9);
        }
        ctx.font = 'bold 11px GameFont, Arial, sans-serif';
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.fillText(leader.mp + '/' + leader.mmp, barX + barW / 2, 52);

        var tpRate = maxTpVal > 0 ? Math.max(0, Math.min(1, tpVal / maxTpVal)) : 0;
        ctx.font = 'bold 12px GameFont, Arial, sans-serif';
        ctx.fillStyle = '#80cbc4';
        ctx.textAlign = 'left';
        ctx.fillText('TP', 10, 68);

        ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
        ctx.fillRect(barX, 62, barW, 11);
        if (tpRate > 0) {
            ctx.fillStyle = '#00bfa5';
            ctx.fillRect(barX + 1, 63, Math.floor((barW - 2) * tpRate), 9);
        }
        ctx.font = 'bold 11px GameFont, Arial, sans-serif';
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.fillText(tpVal + '/' + maxTpVal, barX + barW / 2, 68);

        ctx.font = 'bold 11px GameFont, Arial, sans-serif';
        ctx.fillStyle = '#ffd54f';
        ctx.textAlign = 'right';
        ctx.fillText('ASPD', w - 10, 44);
        ctx.fillStyle = '#ffffff';
        ctx.fillText(aspdStr, w - 10, 60);

        ctx.restore();
        bmp._setDirty();
    };

    Sprite_ArpgPlayerHud.prototype.roundRectPath = function(ctx, x, y, w, h, r) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
    };

    //=========================================================================
    // HUD 元件 2：移動裝置版介面 - 虛擬搖桿 (左側) + 攻擊鍵周圍 4 快捷鍵 (右側)
    //=========================================================================
    function Sprite_ArpgVirtualControls() {
        this.initialize.apply(this, arguments);
    }

    Sprite_ArpgVirtualControls.prototype = Object.create(Sprite.prototype);
    Sprite_ArpgVirtualControls.prototype.constructor = Sprite_ArpgVirtualControls;

    Sprite_ArpgVirtualControls.prototype.initialize = function() {
        Sprite.prototype.initialize.call(this);
        this._joyTouchId = null;
        this._btnTouchIds = {};
        this._slotSprites = [];
        this._lastSlotHash = ['', '', '', ''];

        this._joyRadius = 56;
        this._joyKnobRadius = 24;
        this._joyCenterX = 95;
        this._joyCenterY = Graphics.boxHeight - 95;

        this._atkRadius = 42;
        this._atkCenterX = Graphics.boxWidth - 88;
        this._atkCenterY = Graphics.boxHeight - 88;

        this._slotRadius = 26;
        var orbitR = 104;
        var anglesDeg = [195, 223, 251, 278];
        this._slotPositions = anglesDeg.map(function(deg) {
            var rad = deg * Math.PI / 180;
            return {
                x: Math.round(this._atkCenterX + Math.cos(rad) * orbitR),
                y: Math.round(this._atkCenterY + Math.sin(rad) * orbitR)
            };
        }, this);

        this.createJoystickSprites();
        this.createActionButtons();
        this.bindTouchEvents();
    };

    Sprite_ArpgVirtualControls.prototype.createJoystickSprites = function() {
        var d = this._joyRadius * 2 + 8;
        var baseBmp = new Bitmap(d, d);
        var ctx = baseBmp._context;
        var c = d / 2;
        ctx.save();
        ctx.beginPath();
        ctx.arc(c, c, this._joyRadius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(20, 25, 35, 0.38)';
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(c - 16, c); ctx.lineTo(c + 16, c);
        ctx.moveTo(c, c - 16); ctx.lineTo(c, c + 16);
        ctx.stroke();
        ctx.restore();
        baseBmp._setDirty();

        this._joyBase = new Sprite(baseBmp);
        this._joyBase.anchor.x = 0.5;
        this._joyBase.anchor.y = 0.5;
        this._joyBase.x = this._joyCenterX;
        this._joyBase.y = this._joyCenterY;
        this.addChild(this._joyBase);

        var kd = this._joyKnobRadius * 2 + 6;
        var knobBmp = new Bitmap(kd, kd);
        var kctx = knobBmp._context;
        var kc = kd / 2;
        kctx.save();
        var grad = kctx.createRadialGradient(kc - 5, kc - 5, 3, kc, kc, this._joyKnobRadius);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.85)');
        grad.addColorStop(1, 'rgba(180, 200, 225, 0.55)');
        kctx.beginPath();
        kctx.arc(kc, kc, this._joyKnobRadius, 0, Math.PI * 2);
        kctx.fillStyle = grad;
        kctx.fill();
        kctx.lineWidth = 2;
        kctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
        kctx.stroke();
        kctx.restore();
        knobBmp._setDirty();

        this._joyKnob = new Sprite(knobBmp);
        this._joyKnob.anchor.x = 0.5;
        this._joyKnob.anchor.y = 0.5;
        this._joyKnob.x = this._joyCenterX;
        this._joyKnob.y = this._joyCenterY;
        this.addChild(this._joyKnob);
    };

    Sprite_ArpgVirtualControls.prototype.createActionButtons = function() {
        var ad = this._atkRadius * 2 + 8;
        var atkBmp = new Bitmap(ad, ad);
        var actx = atkBmp._context;
        var ac = ad / 2;
        actx.save();
        var agrad = actx.createRadialGradient(ac, ac - 8, 6, ac, ac, this._atkRadius);
        agrad.addColorStop(0, 'rgba(235, 75, 65, 0.82)');
        agrad.addColorStop(1, 'rgba(145, 25, 25, 0.78)');
        actx.beginPath();
        actx.arc(ac, ac, this._atkRadius, 0, Math.PI * 2);
        actx.fillStyle = agrad;
        actx.fill();
        actx.lineWidth = 3;
        actx.strokeStyle = 'rgba(255, 220, 140, 0.88)';
        actx.stroke();

        actx.font = 'bold 18px GameFont, Arial, sans-serif';
        actx.fillStyle = '#ffffff';
        actx.textAlign = 'center';
        actx.textBaseline = 'middle';
        actx.fillText('ATK', ac, ac + 1);
        actx.restore();
        atkBmp._setDirty();

        this._atkBtn = new Sprite(atkBmp);
        this._atkBtn.anchor.x = 0.5;
        this._atkBtn.anchor.y = 0.5;
        this._atkBtn.x = this._atkCenterX;
        this._atkBtn.y = this._atkCenterY;
        this.addChild(this._atkBtn);

        var sd = this._slotRadius * 2 + 6;
        for (var i = 0; i < 4; i++) {
            var pos = this._slotPositions[i];
            var container = new Sprite();
            container.anchor.x = 0.5;
            container.anchor.y = 0.5;
            container.x = pos.x;
            container.y = pos.y;

            var bgBmp = new Bitmap(sd, sd);
            var sctx = bgBmp._context;
            var sc = sd / 2;
            sctx.save();
            sctx.beginPath();
            sctx.arc(sc, sc, this._slotRadius, 0, Math.PI * 2);
            sctx.fillStyle = 'rgba(25, 32, 48, 0.76)';
            sctx.fill();
            sctx.lineWidth = 2;
            sctx.strokeStyle = 'rgba(210, 225, 255, 0.75)';
            sctx.stroke();
            sctx.restore();
            bgBmp._setDirty();

            var bgSprite = new Sprite(bgBmp);
            bgSprite.anchor.x = 0.5;
            bgSprite.anchor.y = 0.5;
            container.addChild(bgSprite);

            var iconSprite = new Sprite(new Bitmap(32, 32));
            iconSprite.anchor.x = 0.5;
            iconSprite.anchor.y = 0.5;
            container.addChild(iconSprite);

            var cdSprite = new Sprite(new Bitmap(sd, sd));
            cdSprite.anchor.x = 0.5;
            cdSprite.anchor.y = 0.5;
            container.addChild(cdSprite);

            var labelSprite = new Sprite(new Bitmap(sd, sd));
            labelSprite.anchor.x = 0.5;
            labelSprite.anchor.y = 0.5;
            container.addChild(labelSprite);

            var nameSprite = new Sprite(new Bitmap(92, 22));
            nameSprite.anchor.x = 0.5;
            nameSprite.anchor.y = 0;
            nameSprite.x = 0;
            nameSprite.y = this._slotRadius + 3;
            container.addChild(nameSprite);

            this.addChild(container);
            this._slotSprites.push({
                root: container,
                icon: iconSprite,
                cd: cdSprite,
                label: labelSprite,
                name: nameSprite,
                lastCdRatio: -1
            });
        }
    };

    Sprite_ArpgVirtualControls.prototype.bindTouchEvents = function() {
        var self = this;

        this._onTouchStart = function(e) {
            if (!self.visible || !self.parent) return;
            for (var i = 0; i < e.changedTouches.length; i++) {
                var t = e.changedTouches[i];
                var pt = self.pageToCanvas(t.pageX, t.pageY);
                if (self.handlePressDown(t.identifier, pt.x, pt.y)) {
                    e.preventDefault();
                }
            }
        };

        this._onTouchMove = function(e) {
            if (!self.visible || !self.parent) return;
            for (var i = 0; i < e.changedTouches.length; i++) {
                var t = e.changedTouches[i];
                var pt = self.pageToCanvas(t.pageX, t.pageY);
                if (t.identifier === self._joyTouchId) {
                    self.updateJoystickDrag(pt.x, pt.y);
                    e.preventDefault();
                } else if ($gamePlayer && $gamePlayer._arpgPendingMagicCast && $gameMap) {
                    var mx = $gameMap.canvasToMapX(pt.x);
                    var my = $gameMap.canvasToMapY(pt.y);
                    $gamePlayer.updateArpgMagicCircleHover(mx, my);
                }
            }
        };

        this._onTouchEnd = function(e) {
            for (var i = 0; i < e.changedTouches.length; i++) {
                var t = e.changedTouches[i];
                self.handlePressUp(t.identifier);
            }
        };

        this._onMouseDown = function(e) {
            if (!self.visible || !self.parent || e.button !== 0) return;
            var pt = self.pageToCanvas(e.pageX, e.pageY);
            self.handlePressDown('mouse', pt.x, pt.y);
        };

        this._onMouseMove = function(e) {
            var pt = self.pageToCanvas(e.pageX, e.pageY);
            if (self._joyTouchId === 'mouse') {
                self.updateJoystickDrag(pt.x, pt.y);
            } else if ($gamePlayer && $gamePlayer._arpgPendingMagicCast && $gameMap && (SceneManager._scene instanceof Scene_Map)) {
                var mx = $gameMap.canvasToMapX(pt.x);
                var my = $gameMap.canvasToMapY(pt.y);
                $gamePlayer.updateArpgMagicCircleHover(mx, my);
            }
        };

        this._onMouseUp = function() {
            self.handlePressUp('mouse');
        };

        document.addEventListener('touchstart', this._onTouchStart, { passive: false });
        document.addEventListener('touchmove', this._onTouchMove, { passive: false });
        document.addEventListener('touchend', this._onTouchEnd);
        document.addEventListener('touchcancel', this._onTouchEnd);
        document.addEventListener('mousedown', this._onMouseDown);
        document.addEventListener('mousemove', this._onMouseMove);
        document.addEventListener('mouseup', this._onMouseUp);
    };

    Sprite_ArpgVirtualControls.prototype.destroy = function(options) {
        document.removeEventListener('touchstart', this._onTouchStart);
        document.removeEventListener('touchmove', this._onTouchMove);
        document.removeEventListener('touchend', this._onTouchEnd);
        document.removeEventListener('touchcancel', this._onTouchEnd);
        document.removeEventListener('mousedown', this._onMouseDown);
        document.removeEventListener('mousemove', this._onMouseMove);
        document.removeEventListener('mouseup', this._onMouseUp);
        if ($gamePlayer) {
            $gamePlayer.setArpgJoystickDirection(0);
        }
        Sprite.prototype.destroy.call(this, options);
    };

    Sprite_ArpgVirtualControls.prototype.pageToCanvas = function(pageX, pageY) {
        return {
            x: Graphics.pageToCanvasX(pageX),
            y: Graphics.pageToCanvasY(pageY)
        };
    };

    Sprite_ArpgVirtualControls.prototype.isPointInsideControl = function(x, y) {
        if (!this.visible) return false;
        if (Math.hypot(x - this._joyCenterX, y - this._joyCenterY) <= this._joyRadius + 16) return true;
        if (Math.hypot(x - this._atkCenterX, y - this._atkCenterY) <= this._atkRadius + 10) return true;
        for (var i = 0; i < 4; i++) {
            var pos = this._slotPositions[i];
            if (Math.hypot(x - pos.x, y - pos.y) <= this._slotRadius + 8) return true;
        }
        return false;
    };

    Sprite_ArpgVirtualControls.prototype.handlePressDown = function(id, x, y) {
        if ($gameMap.isEventRunning() || !(SceneManager._scene instanceof Scene_Map)) return false;

        if (this._joyTouchId === null && Math.hypot(x - this._joyCenterX, y - this._joyCenterY) <= this._joyRadius + 18) {
            this._joyTouchId = id;
            this.updateJoystickDrag(x, y);
            return true;
        }

        if (Math.hypot(x - this._atkCenterX, y - this._atkCenterY) <= this._atkRadius + 8) {
            this._btnTouchIds[id] = 'atk';
            this._atkBtn.scale.x = 0.88;
            this._atkBtn.scale.y = 0.88;
            $gamePlayer.triggerArpgMainAttack();
            return true;
        }

        for (var i = 0; i < 4; i++) {
            var pos = this._slotPositions[i];
            if (Math.hypot(x - pos.x, y - pos.y) <= this._slotRadius + 6) {
                this._btnTouchIds[id] = 'slot' + i;
                this._slotSprites[i].root.scale.x = 0.88;
                this._slotSprites[i].root.scale.y = 0.88;
                $gamePlayer.triggerArpgHotkey(i);
                return true;
            }
        }

        return false;
    };

    Sprite_ArpgVirtualControls.prototype.updateJoystickDrag = function(x, y) {
        var dx = x - this._joyCenterX;
        var dy = y - this._joyCenterY;
        var dist = Math.hypot(dx, dy);
        var maxDist = this._joyRadius - 8;

        if (dist > maxDist) {
            dx = (dx / dist) * maxDist;
            dy = (dy / dist) * maxDist;
        }

        this._joyKnob.x = this._joyCenterX + dx;
        this._joyKnob.y = this._joyCenterY + dy;

        if (dist < 12) {
            $gamePlayer.setArpgJoystickDirection(0);
            return;
        }

        var angle = Math.atan2(dy, dx) * 180 / Math.PI;
        var dir = 0;
        if (angle >= -22.5 && angle < 22.5) dir = 6;
        else if (angle >= 22.5 && angle < 67.5) dir = 3;
        else if (angle >= 67.5 && angle < 112.5) dir = 2;
        else if (angle >= 112.5 && angle < 157.5) dir = 1;
        else if (angle >= 157.5 || angle < -157.5) dir = 4;
        else if (angle >= -157.5 && angle < -112.5) dir = 7;
        else if (angle >= -112.5 && angle < -67.5) dir = 8;
        else if (angle >= -67.5 && angle < -22.5) dir = 9;

        $gamePlayer.setArpgJoystickDirection(dir);
    };

    Sprite_ArpgVirtualControls.prototype.handlePressUp = function(id) {
        if (this._joyTouchId === id) {
            this._joyTouchId = null;
            this._joyKnob.x = this._joyCenterX;
            this._joyKnob.y = this._joyCenterY;
            $gamePlayer.setArpgJoystickDirection(0);
        }
        var btn = this._btnTouchIds[id];
        if (btn === 'atk') {
            this._atkBtn.scale.x = 1.0;
            this._atkBtn.scale.y = 1.0;
        } else if (btn && btn.indexOf('slot') === 0) {
            var idx = Number(btn.replace('slot', ''));
            if (this._slotSprites[idx]) {
                this._slotSprites[idx].root.scale.x = 1.0;
                this._slotSprites[idx].root.scale.y = 1.0;
            }
        }
        delete this._btnTouchIds[id];
    };

    Sprite_ArpgVirtualControls.prototype.update = function() {
        Sprite.prototype.update.call(this);
        var isMobileMode = ($gameSystem.getArpgUiMode() === 'mobile');
        this.visible = isMobileMode && !$gameMap.isEventRunning();
        if (!this.visible) return;
        this.refreshSlotVisuals();
    };

    Sprite_ArpgVirtualControls.prototype.refreshSlotVisuals = function() {
        var hotkeys = $gameSystem.getArpgHotkeys();
        var iconSet = ImageManager.loadSystem('IconSet');
        var pw = Window_Base._iconWidth;
        var ph = Window_Base._iconHeight;

        for (var i = 0; i < 4; i++) {
            var slot = hotkeys[i];
            var ui = this._slotSprites[i];
            var itemCount = 0;
            var iconIndex = 0;
            var boundName = '空';

            if (slot.type === 'skill' && slot.id > 0 && $dataSkills[slot.id]) {
                iconIndex = $dataSkills[slot.id].iconIndex;
                boundName = $dataSkills[slot.id].name;
            } else if (slot.type === 'item' && slot.id > 0 && $dataItems[slot.id]) {
                iconIndex = $dataItems[slot.id].iconIndex;
                boundName = $dataItems[slot.id].name;
                itemCount = $gameParty.numItems($dataItems[slot.id]);
            }

            var hash = slot.type + ':' + slot.id + ':' + iconIndex + ':' + itemCount + ':' + boundName;
            if (this._lastSlotHash[i] !== hash && iconSet.isReady()) {
                this._lastSlotHash[i] = hash;

                ui.icon.bitmap.clear();
                if (iconIndex > 0) {
                    var sx = (iconIndex % 16) * pw;
                    var sy = Math.floor(iconIndex / 16) * ph;
                    ui.icon.bitmap.blt(iconSet, sx, sy, pw, ph, 0, 0);
                }

                var lbmp = ui.label.bitmap;
                var lw = lbmp.width;
                var lh = lbmp.height;
                lbmp.clear();
                lbmp.fontSize = 13;
                lbmp.fontBold = true;
                lbmp.outlineColor = 'rgba(0,0,0,0.9)';
                lbmp.outlineWidth = 3;
                lbmp.textColor = '#ffd54f';
                lbmp.drawText(String(i + 1), 6, 2, lw, 16, 'left');

                if (slot.type === 'item' && slot.id > 0) {
                    lbmp.textColor = itemCount > 0 ? '#ffffff' : '#ff5252';
                    lbmp.drawText(String(itemCount), 0, lh - 18, lw - 6, 16, 'right');
                }

                var nbmp = ui.name.bitmap;
                var nw = nbmp.width;
                var nh = nbmp.height;
                var nctx = nbmp._context;
                nbmp.clear();
                nctx.save();
                nctx.fillStyle = 'rgba(15, 20, 32, 0.78)';
                nctx.fillRect(4, 2, nw - 8, nh - 4);
                nctx.restore();
                nbmp._setDirty();

                nbmp.fontSize = 12;
                nbmp.fontBold = true;
                nbmp.outlineColor = 'rgba(0, 0, 0, 0.95)';
                nbmp.outlineWidth = 3;
                nbmp.textColor = (slot.type === 'none' || slot.id <= 0) ? '#b0bec5' : '#ffffff';
                nbmp.drawText(boundName, 6, 1, nw - 12, nh - 2, 'center');
            }

            var cdRatio = slot.cd > 0 ? (slot.cd / Math.max(1, slot.maxCd)) : 0;
            if (Math.abs(ui.lastCdRatio - cdRatio) > 0.01) {
                ui.lastCdRatio = cdRatio;
                var cbmp = ui.cd.bitmap;
                var cw = cbmp.width;
                var ch = cbmp.height;
                cbmp.clear();
                if (cdRatio > 0) {
                    var ctx = cbmp._context;
                    var cc = cw / 2;
                    ctx.save();
                    ctx.beginPath();
                    ctx.moveTo(cc, cc);
                    ctx.arc(cc, cc, this._slotRadius, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * cdRatio);
                    ctx.closePath();
                    ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
                    ctx.fill();
                    ctx.restore();
                    cbmp._setDirty();
                }
            }
        }
    };

    //=========================================================================
    // 遊戲內快捷欄配置介面 (Scene_ArpgHotkey)
    //=========================================================================
    function Window_ArpgHotkeySlots() {
        this.initialize.apply(this, arguments);
    }

    Window_ArpgHotkeySlots.prototype = Object.create(Window_HorzCommand.prototype);
    Window_ArpgHotkeySlots.prototype.constructor = Window_ArpgHotkeySlots;

    Window_ArpgHotkeySlots.prototype.initialize = function(x, y) {
        Window_HorzCommand.prototype.initialize.call(this, x, y);
    };

    Window_ArpgHotkeySlots.prototype.windowWidth = function() {
        return Graphics.boxWidth;
    };

    Window_ArpgHotkeySlots.prototype.windowHeight = function() {
        return 120;
    };

    Window_ArpgHotkeySlots.prototype.maxCols = function() {
        return 4;
    };

    Window_ArpgHotkeySlots.prototype.itemHeight = function() {
        return 84;
    };

    Window_ArpgHotkeySlots.prototype.makeCommandList = function() {
        var hotkeys = $gameSystem.getArpgHotkeys();
        for (var i = 0; i < 4; i++) {
            this.addCommand('快捷鍵 ' + (i + 1), 'slot' + i, true, hotkeys[i]);
        }
    };

    Window_ArpgHotkeySlots.prototype.drawItem = function(index) {
        var rect = this.itemRectForText(index);
        var hotkeys = $gameSystem.getArpgHotkeys();
        var slot = hotkeys[index] || { type: 'none', id: 0 };
        var title = '快捷鍵 ' + (index + 1);
        var boundName = '未設定';
        var iconIndex = 0;

        if (slot.type === 'skill' && slot.id > 0 && $dataSkills[slot.id]) {
            boundName = $dataSkills[slot.id].name;
            iconIndex = $dataSkills[slot.id].iconIndex;
        } else if (slot.type === 'item' && slot.id > 0 && $dataItems[slot.id]) {
            boundName = $dataItems[slot.id].name;
            iconIndex = $dataItems[slot.id].iconIndex;
        }

        this.changeTextColor(this.systemColor());
        this.contents.fontSize = 18;
        this.drawText(title, rect.x, rect.y + 2, rect.width, 'center');

        var y2 = rect.y + 36;
        this.contents.fontSize = 20;
        if (iconIndex > 0) {
            this.resetTextColor();
            this.drawIcon(iconIndex, rect.x + 6, y2 + 2);
            this.drawText(boundName, rect.x + 44, y2, Math.max(40, rect.width - 48), 'left');
        } else {
            this.changePaintOpacity(false);
            this.drawText(boundName, rect.x, y2, rect.width, 'center');
            this.changePaintOpacity(true);
        }
    };

    function Window_ArpgHotkeyCategory() {
        this.initialize.apply(this, arguments);
    }

    Window_ArpgHotkeyCategory.prototype = Object.create(Window_HorzCommand.prototype);
    Window_ArpgHotkeyCategory.prototype.constructor = Window_ArpgHotkeyCategory;

    Window_ArpgHotkeyCategory.prototype.windowWidth = function() {
        return Graphics.boxWidth;
    };

    Window_ArpgHotkeyCategory.prototype.maxCols = function() {
        return 5;
    };

    Window_ArpgHotkeyCategory.prototype.makeCommandList = function() {
        var modeLabel = $gameSystem.getArpgUiModeLabel();
        var previewLabel = $gameSystem.isArpgZonePreviewEnabled() ? '開啟' : '關閉';
        this.addCommand('已習得技能', 'skill');
        this.addCommand('背包物品', 'item');
        this.addCommand('介面:' + modeLabel, 'uimode');
        this.addCommand('範圍預覽:' + previewLabel, 'preview');
        this.addCommand('清空該槽位', 'clear');
    };

    function Window_ArpgHotkeyCandidateList() {
        this.initialize.apply(this, arguments);
    }

    Window_ArpgHotkeyCandidateList.prototype = Object.create(Window_Selectable.prototype);
    Window_ArpgHotkeyCandidateList.prototype.constructor = Window_ArpgHotkeyCandidateList;

    Window_ArpgHotkeyCandidateList.prototype.initialize = function(x, y, width, height) {
        Window_Selectable.prototype.initialize.call(this, x, y, width, height);
        this._category = 'skill';
        this._data = [];
        this.refresh();
    };

    Window_ArpgHotkeyCandidateList.prototype.setCategory = function(category) {
        if (this._category !== category) {
            this._category = category;
            this.refresh();
            this.resetScroll();
        }
    };

    Window_ArpgHotkeyCandidateList.prototype.maxCols = function() {
        return 2;
    };

    Window_ArpgHotkeyCandidateList.prototype.maxItems = function() {
        return this._data ? this._data.length : 0;
    };

    Window_ArpgHotkeyCandidateList.prototype.item = function() {
        return this._data && this.index() >= 0 ? this._data[this.index()] : null;
    };

    Window_ArpgHotkeyCandidateList.prototype.makeItemList = function() {
        this._data = [];
        var leader = $gameParty.leader();
        if (!leader) return;

        if (this._category === 'skill') {
            var skills = leader.skills();
            for (var i = 0; i < skills.length; i++) {
                if (skills[i]) this._data.push(skills[i]);
            }
        } else if (this._category === 'item') {
            var items = $gameParty.items();
            for (var j = 0; j < items.length; j++) {
                if (items[j] && items[j].consumable) {
                    this._data.push(items[j]);
                }
            }
        }
    };

    Window_ArpgHotkeyCandidateList.prototype.refresh = function() {
        this.makeItemList();
        this.createContents();
        this.drawAllItems();
    };

    Window_ArpgHotkeyCandidateList.prototype.drawItem = function(index) {
        var item = this._data[index];
        if (!item) return;
        var rect = this.itemRectForText(index);
        this.resetTextColor();
        this.drawItemName(item, rect.x, rect.y, rect.width - 96);

        if (this._category === 'skill') {
            var leader = $gameParty.leader();
            var mpCost = leader ? leader.skillMpCost(item) : 0;
            var tpCost = leader ? leader.skillTpCost(item) : 0;
            var parts = [];
            if (mpCost > 0) parts.push(mpCost + ' MP');
            if (tpCost > 0) parts.push(tpCost + ' TP');
            if (parts.length > 0) {
                this.changeTextColor(mpCost > 0 ? this.mpCostColor() : this.tpCostColor());
                this.drawText(parts.join(' / '), rect.x, rect.y, rect.width, 'right');
            }
        } else if (this._category === 'item') {
            var num = $gameParty.numItems(item);
            this.drawText('x' + num, rect.x, rect.y, rect.width, 'right');
        }
    };

    function Scene_ArpgHotkey() {
        this.initialize.apply(this, arguments);
    }

    Scene_ArpgHotkey.prototype = Object.create(Scene_MenuBase.prototype);
    Scene_ArpgHotkey.prototype.constructor = Scene_ArpgHotkey;

    Scene_ArpgHotkey.prototype.create = function() {
        Scene_MenuBase.prototype.create.call(this);
        this.createHelpWindow();
        this.refreshHelpText();

        var wy = this._helpWindow.height;
        this._slotWindow = new Window_ArpgHotkeySlots(0, wy);
        this._slotWindow.setHandler('ok', this.onSlotOk.bind(this));
        this._slotWindow.setHandler('cancel', this.popScene.bind(this));
        this.addWindow(this._slotWindow);

        wy += this._slotWindow.height;
        this._catWindow = new Window_ArpgHotkeyCategory(0, wy);
        this._catWindow.setHandler('skill', this.onCategoryOk.bind(this));
        this._catWindow.setHandler('item', this.onCategoryOk.bind(this));
        this._catWindow.setHandler('uimode', this.onToggleUiMode.bind(this));
        this._catWindow.setHandler('preview', this.onToggleZonePreview.bind(this));
        this._catWindow.setHandler('clear', this.onCategoryClear.bind(this));
        this._catWindow.setHandler('cancel', this.onCategoryCancel.bind(this));
        this._catWindow.deactivate();
        this.addWindow(this._catWindow);

        wy += this._catWindow.height;
        var listH = Graphics.boxHeight - wy;
        this._listWindow = new Window_ArpgHotkeyCandidateList(0, wy, Graphics.boxWidth, listH);
        this._listWindow.setHandler('ok', this.onItemOk.bind(this));
        this._listWindow.setHandler('cancel', this.onItemCancel.bind(this));
        this._listWindow.deactivate();
        this.addWindow(this._listWindow);
    };

    Scene_ArpgHotkey.prototype.refreshHelpText = function(extraNote) {
        var modeLabel = $gameSystem.getArpgUiModeLabel();
        var previewState = $gameSystem.isArpgZonePreviewEnabled() ? '開啟' : '關閉';
        var baseText = '目前介面：' + modeLabel + '｜範圍預覽：' + previewState + '（V鍵切換）｜PC主攻擊鍵：F｜選擇快捷鍵 (1~4) 綁定技能/物品。';
        this._helpWindow.setText(extraNote ? (extraNote + '（' + baseText + '）') : baseText);
    };

    Scene_ArpgHotkey.prototype.update = function() {
        Scene_MenuBase.prototype.update.call(this);
        if (this._catWindow.active) {
            var sym = this._catWindow.currentSymbol();
            if (sym === 'skill' || sym === 'item') {
                this._listWindow.setCategory(sym);
            }
        }
    };

    Scene_ArpgHotkey.prototype.onSlotOk = function() {
        this._catWindow.activate();
        this._catWindow.select(0);
    };

    Scene_ArpgHotkey.prototype.onCategoryOk = function() {
        var sym = this._catWindow.currentSymbol();
        this._listWindow.setCategory(sym);
        this._listWindow.activate();
        this._listWindow.select(0);
    };

    Scene_ArpgHotkey.prototype.onToggleUiMode = function() {
        $gameSystem.toggleArpgUiMode();
        this._catWindow.refresh();
        this._catWindow.activate();
        this.refreshHelpText('已切換為 ' + $gameSystem.getArpgUiModeLabel());
    };

    Scene_ArpgHotkey.prototype.onToggleZonePreview = function() {
        var enabled = $gameSystem.toggleArpgZonePreview();
        this._catWindow.refresh();
        this._catWindow.activate();
        this.refreshHelpText('攻擊範圍預覽已' + (enabled ? '開啟' : '關閉'));
    };

    Scene_ArpgHotkey.prototype.onCategoryClear = function() {
        var slotIdx = this._slotWindow.index() + 1;
        $gameSystem.clearArpgHotkey(slotIdx);
        this._slotWindow.refresh();
        this._catWindow.deactivate();
        this._slotWindow.activate();
    };

    Scene_ArpgHotkey.prototype.onCategoryCancel = function() {
        this._catWindow.deactivate();
        this._slotWindow.activate();
    };

    Scene_ArpgHotkey.prototype.onItemOk = function() {
        var item = this._listWindow.item();
        if (item) {
            var slotIdx = this._slotWindow.index() + 1;
            var type = this._catWindow.currentSymbol();
            $gameSystem.setArpgHotkey(slotIdx, type, item.id);
            this._slotWindow.refresh();
        }
        this._listWindow.deselect();
        this._listWindow.deactivate();
        this._catWindow.deactivate();
        this._slotWindow.activate();
    };

    Scene_ArpgHotkey.prototype.onItemCancel = function() {
        this._listWindow.deselect();
        this._listWindow.deactivate();
        this._catWindow.activate();
    };

    window.Scene_ArpgHotkey = Scene_ArpgHotkey;

    //=========================================================================
    // Scene_Map 擴充：加入範圍預覽指示器、地面魔法陣、右鍵取消、玩家左上 HUD、虛擬搖桿與系統提醒
    //=========================================================================
    var _Scene_Map_createSpriteset = Scene_Map.prototype.createSpriteset;
    Scene_Map.prototype.createSpriteset = function() {
        _Scene_Map_createSpriteset.call(this);
        this._arpgZonePreview = new Sprite_ArpgAttackZonePreview();
        this.addChild(this._arpgZonePreview);

        this._arpgMagicCircle = null;

        this._arpgEffectContainer = new Sprite();
        this.addChild(this._arpgEffectContainer);

        this._arpgPopupContainer = new Sprite();
        this.addChild(this._arpgPopupContainer);
    };

    Scene_Map.prototype.setArpgMagicCircle = function(mapX, mapY, isAllTargets) {
        this.clearArpgMagicCircle();
        this._arpgMagicCircle = new Sprite_ArpgMagicCircle(mapX, mapY, isAllTargets);
        this.addChild(this._arpgMagicCircle);
    };

    Scene_Map.prototype.updateArpgMagicCircleTile = function(mapX, mapY) {
        if (this._arpgMagicCircle) {
            this._arpgMagicCircle.setMapTile(mapX, mapY);
        }
    };

    Scene_Map.prototype.clearArpgMagicCircle = function() {
        if (this._arpgMagicCircle && this._arpgMagicCircle.parent) {
            this._arpgMagicCircle.parent.removeChild(this._arpgMagicCircle);
        }
        this._arpgMagicCircle = null;
    };

    var _Scene_Map_createDisplayObjects = Scene_Map.prototype.createDisplayObjects;
    Scene_Map.prototype.createDisplayObjects = function() {
        _Scene_Map_createDisplayObjects.call(this);
        this._arpgPlayerHud = new Sprite_ArpgPlayerHud();
        this.addChild(this._arpgPlayerHud);

        this._arpgVirtualControls = new Sprite_ArpgVirtualControls();
        this.addChild(this._arpgVirtualControls);

        this._arpgSystemNotice = new Sprite_ArpgSystemNotice();
        this.addChild(this._arpgSystemNotice);
    };

    var _Scene_Map_update = Scene_Map.prototype.update;
    Scene_Map.prototype.update = function() {
        if ($gamePlayer && $gamePlayer._arpgPendingMagicCast && TouchInput.isCancelled()) {
            SoundManager.playCancel();
            $gamePlayer.cancelArpgPendingMagicCast(true);
            Input.clear();
            TouchInput.clear();
        }
        _Scene_Map_update.call(this);
        $gameSystem.updateArpgHotkeyCooldowns();
        this.updateArpgDamagePopups();
        this.updateArpgWeaponZoneEffects();
    };

    Scene_Map.prototype.spawnArpgWeaponZoneEffect = function(character, dir, weaponCat, lineRange) {
        if (!this._arpgEffectContainer) return;
        var fx = new Sprite_ArpgWeaponZoneEffect(character, dir, weaponCat, lineRange);
        this._arpgEffectContainer.addChild(fx);
    };

    Scene_Map.prototype.updateArpgWeaponZoneEffects = function() {
        if (!this._arpgEffectContainer) return;
        var children = this._arpgEffectContainer.children;
        for (var i = children.length - 1; i >= 0; i--) {
            var child = children[i];
            if (child.isFinished && child.isFinished()) {
                this._arpgEffectContainer.removeChild(child);
            }
        }
    };

    Scene_Map.prototype.spawnArpgDamagePopup = function(damage, isCrit, x, y, mode) {
        if (!this._arpgPopupContainer) return;
        var popup = new Sprite_RoDamagePopup(damage, isCrit, x, y, pDamageFontSize, mode);
        this._arpgPopupContainer.addChild(popup);
    };

    Scene_Map.prototype.updateArpgDamagePopups = function() {
        if (!this._arpgPopupContainer) return;
        var children = this._arpgPopupContainer.children;
        for (var i = children.length - 1; i >= 0; i--) {
            var child = children[i];
            if (child.isFinished && child.isFinished()) {
                this._arpgPopupContainer.removeChild(child);
            }
        }
    };

    var _Scene_Map_processMapTouch = Scene_Map.prototype.processMapTouch;
    Scene_Map.prototype.processMapTouch = function() {
        if ($gamePlayer && $gamePlayer._arpgPendingMagicCast && TouchInput.isCancelled()) {
            SoundManager.playCancel();
            $gamePlayer.cancelArpgPendingMagicCast(true);
            return;
        }

        if (this._arpgPlayerHud && TouchInput.isTriggered()) {
            if (this._arpgPlayerHud.isPointInsideConfigBtn(TouchInput.x, TouchInput.y)) {
                SoundManager.playOk();
                SceneManager.push(Scene_ArpgHotkey);
                return;
            }
            if (this._arpgPlayerHud.isPointInsideHud(TouchInput.x, TouchInput.y)) {
                return;
            }
        }

        if (this._arpgVirtualControls && (TouchInput.isTriggered() || TouchInput.isPressed())) {
            if (this._arpgVirtualControls.isPointInsideControl(TouchInput.x, TouchInput.y)) {
                return;
            }
        }

        if (TouchInput.isTriggered()) {
            if (this._arpgMagicCircle && this._arpgMagicCircle.isPointInsideCancelBtn(TouchInput.x, TouchInput.y)) {
                SoundManager.playCancel();
                $gamePlayer.cancelArpgPendingMagicCast(true);
                return;
            }

            var tx = $gameMap.canvasToMapX(TouchInput.x);
            var ty = $gameMap.canvasToMapY(TouchInput.y);

            if ($gamePlayer && $gamePlayer._arpgPendingMagicCast) {
                $gamePlayer.handleArpgMagicCircleMapClick(tx, ty);
                return;
            }

            var events = $gameMap.eventsXy(tx, ty);
            var clickedTarget = null;
            for (var i = 0; i < events.length; i++) {
                if (events[i].isArpgTarget()) {
                    clickedTarget = events[i];
                    break;
                }
            }

            if (clickedTarget) {
                $gamePlayer.setArpgTarget(clickedTarget);
                return;
            } else {
                $gamePlayer.clearArpgTarget();
            }
        }
        _Scene_Map_processMapTouch.call(this);
    };

    //=========================================================================
    // Sprite_Character 擴充：目標下方鎖定圖示、血條、受擊閃紅光與 RO 跳字
    //=========================================================================
    var _Sprite_Character_update = Sprite_Character.prototype.update;
    Sprite_Character.prototype.update = function() {
        _Sprite_Character_update.call(this);
        this.updateArpgTargetLock();
        this.updateArpgHpBar();
        this.updateArpgHitFlash();
        this.updateArpgPopups();
    };

    Sprite_Character.prototype.updateArpgTargetLock = function() {
        var isTarget = (this._character instanceof Game_Event) &&
                       ($gamePlayer.arpgTarget() === this._character);

        if (isTarget) {
            if (!this._arpgLockSprite) {
                this.createArpgTargetLock();
            }
            this._arpgLockSprite.visible = true;
            var pulse = 1.0 + Math.sin(Graphics.frameCount * 0.16) * 0.08;
            this._arpgLockSprite.scale.x = pulse;
            this._arpgLockSprite.scale.y = pulse;
        } else if (this._arpgLockSprite) {
            this._arpgLockSprite.visible = false;
        }
    };

    Sprite_Character.prototype.createArpgTargetLock = function() {
        var w = 64;
        var h = 32;
        var bmp = new Bitmap(w, h);
        var ctx = bmp._context;
        var cx = w / 2;
        var cy = h / 2;

        ctx.save();
        ctx.beginPath();
        ctx.ellipse(cx, cy, 22, 9, 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 65, 55, 0.24)';
        ctx.fill();
        ctx.lineWidth = 2.2;
        ctx.strokeStyle = '#ff5252';
        ctx.stroke();

        ctx.strokeStyle = '#ffd54f';
        ctx.lineWidth = 2;
        var b = 6;
        ctx.beginPath();
        ctx.moveTo(cx - 24, cy - 3); ctx.lineTo(cx - 24, cy - 8); ctx.lineTo(cx - 24 + b, cy - 8);
        ctx.moveTo(cx + 24, cy - 3); ctx.lineTo(cx + 24, cy - 8); ctx.lineTo(cx + 24 - b, cy - 8);
        ctx.moveTo(cx - 24, cy + 3); ctx.lineTo(cx - 24, cy + 8); ctx.lineTo(cx - 24 + b, cy + 8);
        ctx.moveTo(cx + 24, cy + 3); ctx.lineTo(cx + 24, cy + 8); ctx.lineTo(cx + 24 - b, cy + 8);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(cx, cy + 6);
        ctx.lineTo(cx + 5, cy + 11);
        ctx.lineTo(cx, cy + 15);
        ctx.lineTo(cx - 5, cy + 11);
        ctx.closePath();
        ctx.fillStyle = '#ff3d00';
        ctx.fill();
        ctx.lineWidth = 1.2;
        ctx.strokeStyle = '#fff59d';
        ctx.stroke();
        ctx.restore();
        bmp._setDirty();

        this._arpgLockSprite = new Sprite(bmp);
        this._arpgLockSprite.anchor.x = 0.5;
        this._arpgLockSprite.anchor.y = 0.5;
        this._arpgLockSprite.x = 0;
        this._arpgLockSprite.y = 4;
        this.addChildAt(this._arpgLockSprite, 0);
    };

    Sprite_Character.prototype.updateArpgHitFlash = function() {
        var ch = this._character;
        if (!(ch instanceof Game_Event) && ch !== $gamePlayer) return;
        var timer = ch._arpgHitFlashTimer || 0;
        if (timer > 0) {
            var max = Math.max(1, ch._arpgHitFlashMax || pFlashDuration);
            var strength = Math.min(180, Math.floor(180 * (timer / max)));
            this.setBlendColor([255, 45, 45, strength]);
        } else {
            this.setBlendColor([0, 0, 0, 0]);
        }
    };

    Sprite_Character.prototype.updateArpgPopups = function() {
        var ch = this._character;
        if (!(ch instanceof Game_Event) && ch !== $gamePlayer) return;
        var pending = ch._arpgPendingPopups;
        if (pending && pending.length > 0 && SceneManager._scene instanceof Scene_Map) {
            var spriteHeight = this.height || $gameMap.tileHeight();
            var startX = this.x;
            var startY = this.y - spriteHeight * 0.75;
            var defaultMode = (ch === $gamePlayer) ? 'playerHit' : 'normal';
            while (pending.length > 0) {
                var info = pending.shift();
                SceneManager._scene.spawnArpgDamagePopup(
                    info.damage,
                    info.isCrit,
                    startX,
                    startY,
                    info.mode || defaultMode
                );
            }
        }
    };

    Sprite_Character.prototype.updateArpgHpBar = function() {
        var isTarget = (this._character instanceof Game_Event) &&
                       ($gamePlayer.arpgTarget() === this._character);

        if (isTarget) {
            if (!this._arpgHpSprite) {
                this.createArpgHpBar();
            }
            this._arpgHpSprite.visible = true;
            this.refreshArpgHpBar();
        } else if (this._arpgHpSprite) {
            this._arpgHpSprite.visible = false;
        }
    };

    Sprite_Character.prototype.createArpgHpBar = function() {
        var w = pHpBarWidth;
        var h = pHpBarHeight;

        this._arpgHpSprite = new Sprite(new Bitmap(w + 2, h + 2));
        this._arpgHpSprite.anchor.x = 0.5;
        this._arpgHpSprite.anchor.y = 0;
        this._arpgHpSprite.x = 0;
        this._arpgHpSprite.y = 14;
        this.addChild(this._arpgHpSprite);
        this._lastArpgHp = -1;
    };

    Sprite_Character.prototype.refreshArpgHpBar = function() {
        var ev = this._character;
        if (this._lastArpgHp === ev._arpgHp) return;
        this._lastArpgHp = ev._arpgHp;

        var w = pHpBarWidth;
        var h = pHpBarHeight;
        var bmp = this._arpgHpSprite.bitmap;
        var rate = Math.max(0, Math.min(1, ev._arpgHp / ev._arpgMaxHp));

        bmp.clear();
        bmp.fillRect(0, 0, w + 2, h + 2, 'rgba(0, 0, 0, 0.8)');

        var color = '#2ecc71';
        if (rate <= 0.25) color = '#e74c3c';
        else if (rate <= 0.5) color = '#f1c40f';

        var fillW = Math.floor(w * rate);
        if (fillW > 0) {
            bmp.fillRect(1, 1, fillW, h, color);
        }
    };

})();
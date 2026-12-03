                                                                          
                                                                           
                                                                          
                                                                     
  
                                                                         

root.SaveMenu = {
    Type = SaveMenuType.SG0,
    DrawType = DrawComponentType.SaveMenu,

    EmptyThumbnailSprite = "SG0SaveSlotPlate",
    FadeInDuration = 0.25,
    FadeOutDuration = 0.25,

    BackgroundSprite = "SG0SaveBackground",
    HelpBarSprite = "SG0SaveHelpBar",
                                                         
    MedallionSprites = {},
    MedallionRingSprite = "SG0SaveMedallionRing",
    MedallionIconSprites = {},
    MedallionPositions = {
        { X = 1530, Y = -60 }, { X = -132, Y = 672 }, { X = 1530, Y = -60 },
    },

    PanelSprite = "SG0SavePanel",
    SlotPlateSprite = "SG0SaveSlotPlate",
    LabelSprites = {},
    EmptyLabelSprite = "SG0SaveLabelEmpty",
    UnlockedSprite = "SG0SaveUnlocked",
    LockedSprite = "SG0SaveLocked",
    UnlockedHoverSprite = "SG0SaveUnlockedHover",
    LockedHoverSprite = "SG0SaveLockedHover",
    FocusSprite = "SG0SaveFocus",
    PageTabSprite = "SG0SavePageTab",
    PageTabHoverSprite = "SG0SavePageTabHover",
    PageDigitSprites = {},
    PageTotalSprite = "SG0SavePageTotal",

                                                                  
    TextColors = { 0xCA0000, 0x00A1EC, 0xFF8A00 },
};

local function sprite(name, sheet, x, y, w, h)
    root.Sprites[name] = {
        Sheet = sheet,
        Bounds = { X = x, Y = y, Width = w, Height = h },
    };
    return name;
end

local s = root.SaveMenu;
sprite("SG0SaveBackground", "SysSaveMenu", 0, 0, 1920, 1080);
sprite("SG0SaveHelpBar", "SysSaveMenu", 0, 1692, 1920, 78);
sprite("SG0SaveMedallionRing", "SysSaveMenu", 2472, 606, 600, 600);
                          
local medallionX = { 1200, 0, 600 };
local iconY = { 408, 0, 204 };
for i = 1, 3 do
    s.MedallionSprites[i] =
        sprite("SG0SaveMedallion" .. i, "SysSaveMenu", medallionX[i], 1086, 600, 600);
    s.MedallionIconSprites[i] =
        sprite("SG0SaveMedallionIcon" .. i, "SysSaveMenu", 1926, iconY[i], 192, 198);
end

sprite("SG0SavePanel", "SaveMenu", 0, 0, 1680, 1014);
sprite("SG0SaveSlotPlate", "SaveMenu", 1686, 84, 288, 162);
local labelX = { 1986, 1686, 1836 };
for i = 1, 3 do
    s.LabelSprites[i] = sprite("SG0SaveLabel" .. i, "SaveMenu", labelX[i], 0, 144, 78);
end
sprite("SG0SaveLabelEmpty", "SaveMenu", 1980, 84, 144, 78);
sprite("SG0SaveUnlocked", "SaveMenu", 1986, 186, 192, 36);
sprite("SG0SaveLocked", "SaveMenu", 1986, 228, 192, 36);
sprite("SG0SaveUnlockedHover", "SaveMenu", 2184, 186, 216, 60);
sprite("SG0SaveLockedHover", "SaveMenu", 2184, 258, 216, 60);
sprite("SG0SaveFocus", "SaveMenu", 1686, 330, 792, 186);
sprite("SG0SavePageTab", "SaveMenu", 2130, 132, 90, 30);
sprite("SG0SavePageTabHover", "SaveMenu", 2232, 132, 102, 54);
for p = 1, 6 do
    s.PageDigitSprites[p] =
        sprite("SG0SavePageDigit" .. p, "SaveMenu", 2328 + 36 * (p - 1), 84, 36, 36);
end
sprite("SG0SavePageTotal", "SaveMenu", 2274, 84, 48, 36);

                                                                           
                                                                     
                                                                    
                                      
root.Charset.CharacterToSc3 = root.Charset.CharacterToSc3 or {};
do
    local map = root.Charset.CharacterToSc3;
    local function add(ch, code)
        if map[ch] == nil then map[ch] = code; end
    end
    add(" ", 0x8000);
    for d = 0, 9 do add(tostring(d), 0x8001 + d); end
    add("N", 0x8018);
    add("o", 0x8033);
    add("/", 0x8040);
    add(":", 0x80C2);
    add("-", 0x8042);
    add(".", 0x80C1);
end

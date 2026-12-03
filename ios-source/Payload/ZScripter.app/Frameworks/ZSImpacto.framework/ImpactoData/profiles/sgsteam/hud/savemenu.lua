                                                                      
                                                                         
                                                                       
                                                                          
                                                                 

root.SaveMenu = {
    Type = SaveMenuType.SG,
    DrawType = DrawComponentType.SaveMenu,

    EmptyThumbnailSprite = "SGSaveNoData2",
    FadeInDuration = 0.25,
    FadeOutDuration = 0.25,

                                                         
    BackgroundSprites = {},
    SlotFrameSprites = {},
    NoDataSprites = {},
    DigitSprites = {},
    PageTotalSprites = {},
    PageTabSprites = {},
    PageTabCurrentSprites = {},
    PageTabHoverSprites = {},
    LockedSprites = {},
    UnlockedSprites = {},

    CellOrigin = { X = 141, Y = 138 },
    CellSpacing = { X = 846, Y = 198 },
    ThumbnailOffset = { X = 16, Y = 16 },
    ThumbnailSize = { X = 240, Y = 135 },
    NumberOffset = { X = 288, Y = 18 },
    DateOffset = { X = 288, Y = 72 },
    TimeOffset = { X = 288, Y = 112 },
    LockOffset = { X = 736, Y = 118 },
    FontSize = 34,
    UnfocusedSlotAlpha = 0.55,
    FocusColor = { X = 1.0, Y = 1.0, Z = 1.0, W = 0.9 },

    PageNumberPos = { X = 1700, Y = 40 },
    PageTabsPos = { X = 695, Y = 990 },
    PageTabSpacing = 90,
};

                                                                          
                                                                     
                                                                 
                                      
root.Charset.CharacterToSc3 = root.Charset.CharacterToSc3 or {};
do
    local map = root.Charset.CharacterToSc3;
    local function add(ch, code)
        if map[ch] == nil then map[ch] = code; end
    end
    for d = 0, 9 do add(tostring(d), 0x8001 + d); end
    add("N", 0x8018);
    add("o", 0x8033);
    add("/", 0x8040);
    add(":", 0x8041);
    add("-", 0x8042);
    add(".", 0x80C1);
end

local sheets = { "QLoadMenu", "SaveMenu", "LoadMenu" };
local digits = {
    { X = 1923, W = 42 }, { X = 1975, W = 31 }, { X = 2018, W = 43 },
    { X = 2066, W = 43 }, { X = 2114, W = 45 }, { X = 2163, W = 42 },
    { X = 2211, W = 43 }, { X = 2260, W = 41 }, { X = 2307, W = 42 },
    { X = 2354, W = 43 },
};

local function sprite(name, sheet, x, y, w, h)
    root.Sprites[name] = {
        Sheet = sheet,
        Bounds = { X = x, Y = y, Width = w, Height = h },
    };
    return name;
end

for i, sheet in ipairs(sheets) do
    local s = root.SaveMenu;
    s.BackgroundSprites[i] = sprite("SGSaveBackground" .. i, sheet, 0, 0, 1920, 1080);
    s.SlotFrameSprites[i] = sprite("SGSaveSlot" .. i, sheet, 1920, 0, 791, 168);
    s.NoDataSprites[i] = sprite("SGSaveNoData" .. i, sheet, 2713, 0, 241, 137);
    for d, digit in ipairs(digits) do
        s.DigitSprites[(i - 1) * 10 + d] =
            sprite("SGSaveDigit" .. i .. "_" .. (d - 1), sheet, digit.X, 175, digit.W, 51);
    end
    s.PageTotalSprites[i] = sprite("SGSavePageTotal" .. i, sheet, 2408, 195, 44, 31);
                                                               
    s.PageTabCurrentSprites[i] = sprite("SGSaveTabBlue" .. i, sheet, 1926, 236, 72, 25);
    s.PageTabSprites[i] = sprite("SGSaveTabGray" .. i, sheet, 2013, 236, 72, 25);
    s.PageTabHoverSprites[i] = sprite("SGSaveTabYellow" .. i, sheet, 2100, 236, 72, 25);
    s.LockedSprites[i] = sprite("SGSaveLocked" .. i, sheet, 1931, 281, 31, 35);
    s.UnlockedSprites[i] = sprite("SGSaveUnlocked" .. i, sheet, 1980, 283, 40, 31);
end

                                                                          
                                                                      
                                                                           
                                                                         
                                                                       
                                                                         
                                                    
root.TipsMenu = {
    Type = TipsMenuType.SG0,
    DrawType = DrawComponentType.SystemMenu,
    FadeInDuration = 0.27,
    FadeOutDuration = 0.27,
    BackgroundSprite = "SG0TipsBackground",
    PanelsSprite = "SG0TipsPanels",

    FilterTabSprites = {},
    FilterLabelSprites = {},
    FilterTabPos = { X = 114, Y = 114 },
    FilterTabStep = 156,

    ListRect = { X = 114, Y = 164, Width = 594, Height = 840 },
    ListRowHeight = 42,
    ListFontSize = 28,
    ListNumberOffset = { X = 10, Y = 4 },
    ListNameOffset = { X = 104, Y = 7 },
    ListNameWidth = 410,
    ListHighlightSprite = "SG0TipsListHighlight",
    ListHoverColor = { X = 1, Y = 1, Z = 1, W = 0.08 },
    NewSprite = "SG0TipsNew",
    NewOffset = { X = 527, Y = 6 },

    ScrollThumbSprite = "SG0TipsScrollThumb",
    ListScrollX = 709,
    ContentScrollX = 1791,

    NumberPos = { X = 872, Y = 76 },
    NumberScale = 0.8,
    CategoryPos = { X = 1428, Y = 80 },
    CategoryFontSize = 32,
    CategoryWidth = 370,
    NamePos = { X = 808, Y = 166 },
    NameFontSize = 46,
    NameWidth = 760,

    NumberDigitSprites = {},
    TotalDigitSprites = {},
    SlashSprite = "SG0TipsSlash",
    CountRightPos = { X = 1790, Y = 196 },

    ContentRect = { X = 806, Y = 376, Width = 960, Height = 624 },
    ContentFontSize = 32,
    ContentLineHeight = 48,

    GuideBarSprite = "SG0TipsGuideBar",
    GuideBarPos = { X = 860, Y = 1014 },

    TextColorIndex = 0,
    SelectedTextColorIndex = 5,
    ReadTextColorIndex = 20,
    CategoryColorIndex = 0,
};

local function sprite(name, sheet, x, y, w, h)
    root.Sprites[name] = {
        Sheet = sheet,
        Bounds = { X = x, Y = y, Width = w, Height = h },
    };
    return name;
end

sprite("SG0TipsBackground", "SysTips", 0, 0, 1920, 1080);
sprite("SG0TipsPanels", "TipsChips", 0, 0, 1920, 1080);
sprite("SG0TipsGuideBar", "SysTips", 857, 1700, 1030, 60);
sprite("SG0TipsListHighlight", "TipsChips", 1927, 150, 592, 41);
sprite("SG0TipsNew", "TipsChips", 2553, 81, 59, 30);
sprite("SG0TipsScrollThumb", "TipsChips", 2848, 13, 23, 67);

                                                                       
                             
for i = 0, 3 do
    root.TipsMenu.FilterTabSprites[i + 1] =
        sprite("SG0TipsFilterTab" .. i, "TipsChips", 1926 + 156 * i, 102, 150, 42);
    root.TipsMenu.FilterLabelSprites[i + 1] =
        sprite("SG0TipsFilterLabel" .. i, "TipsChips", 1926 + 156 * i, 6, 150, 42);
end

                                                                    
local big = {
    { 353, 33 }, { 421, 17 }, { 477, 28 }, { 539, 26 }, { 594, 29 },
    { 657, 26 }, { 713, 31 }, { 776, 27 }, { 836, 27 }, { 893, 32 },
};
local small = {
    { 22, 22 }, { 92, 14 }, { 158, 19 }, { 224, 19 }, { 287, 21 },
    { 354, 21 }, { 419, 23 }, { 489, 17 }, { 550, 23 }, { 618, 23 },
};
for i = 0, 9 do
    local b = big[i + 1];
    root.TipsMenu.NumberDigitSprites[i + 1] = sprite("SG0TipsBigDigit" .. i,
        "MesWin", b[1] + b[2] / 2 - 20, 823, 40, 50);
    local s = small[i + 1];
    root.TipsMenu.TotalDigitSprites[i + 1] = sprite("SG0TipsSmallDigit" .. i,
        "Data", s[1] + s[2] / 2 - 13, 684, 26, 34);
end
sprite("SG0TipsSlash", "MesWin", 951 - 4, 823, 26, 50);

                                                                            
                                                                           
                                                                            
                                                                       
                                                                   
root.TipsMenu = {
    Type = TipsMenuType.SG,
    DrawType = DrawComponentType.SystemMenu,
    FadeInDuration = 0.25,
    FadeOutDuration = 0.25,
    BackgroundSprite = "TipsBackground",

    ListRect = { X = 96, Y = 122, Width = 440, Height = 836 },
    ListRowHeight = 44,
    ListFontSize = 28,
    ListNumberOffset = { X = 8, Y = 6 },
    ListNameOffset = { X = 104, Y = 8 },
    ListNameWidth = 250,
    ListHighlightSprite = "TipsListHighlight",
    ListHoverColor = { X = 1, Y = 1, Z = 1, W = 0.08 },
    NewSprite = "TipsNew",
    NewOffset = { X = 356, Y = 7 },

    ScrollThumbSprite = "TipsScrollThumb",
    ListScrollX = 544,
    ContentScrollX = 1812,

    CategoryPos = { X = 598, Y = 133 },
    CategoryFontSize = 30,
    CategoryWidth = 176,
    NamePos = { X = 604, Y = 194 },
    NameFontSize = 44,
    NameWidth = 1180,

    NumberDigitSprites = {},
    TotalDigitSprites = {},
    SlashSprite = "TipsSlash",
    NumberRightPos = { X = 1836, Y = 46 },

    ContentRect = { X = 604, Y = 300, Width = 1190, Height = 650 },
    ContentFontSize = 34,
    ContentLineHeight = 50,

    TextColorIndex = 0,
    SelectedTextColorIndex = 5,
    ReadTextColorIndex = 20,
    CategoryColorIndex = 0,
};

root.Sprites["TipsBackground"] = {
    Sheet = "TipsChips", Bounds = { X = 0, Y = 0, Width = 1920, Height = 1080 }
};
root.Sprites["TipsListHighlight"] = {
    Sheet = "TipsChips", Bounds = { X = 1922, Y = 187, Width = 423, Height = 34 }
};
root.Sprites["TipsNew"] = {
    Sheet = "TipsChips", Bounds = { X = 1942, Y = 62, Width = 79, Height = 30 }
};
root.Sprites["TipsScrollThumb"] = {
    Sheet = "TipsChips", Bounds = { X = 1924, Y = 32, Width = 14, Height = 107 }
};
root.Sprites["TipsSlash"] = {
    Sheet = "TipsChips", Bounds = { X = 2546, Y = 3, Width = 20, Height = 31 }
};

                                                                     
local bigDigits = {
    { 2064, 42 }, { 2116, 31 }, { 2159, 43 }, { 2207, 43 }, { 2255, 45 },
    { 2303, 43 }, { 2352, 43 }, { 2401, 41 }, { 2448, 42 }, { 2495, 43 },
};
for i = 0, 9 do
    local d = bigDigits[i + 1];
    root.Sprites["TipsNumberDigit" .. i] = {
        Sheet = "TipsChips",
        Bounds = { X = d[1] - 2, Y = 2, Width = d[2] + 4, Height = 51 }
    };
    root.TipsMenu.NumberDigitSprites[#root.TipsMenu.NumberDigitSprites + 1] =
        "TipsNumberDigit" .. i;
                                             
    root.Sprites["TipsTotalDigit" .. i] = {
        Sheet = "TipsChips",
        Bounds = { X = 2571 + 30 * i, Y = 3, Width = 30, Height = 31 }
    };
    root.TipsMenu.TotalDigitSprites[#root.TipsMenu.TotalDigitSprites + 1] =
        "TipsTotalDigit" .. i;
end

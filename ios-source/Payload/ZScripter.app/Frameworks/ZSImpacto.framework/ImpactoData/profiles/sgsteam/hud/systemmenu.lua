                                                                          
                                                                            
                                                                   
                                                        
                                                                        
                                                                 
root.SystemMenu = {
    Type = SystemMenuType.SG,
    DrawType = DrawComponentType.SystemMenu,
    MenuEntriesNum = 12,
    MenuEntriesHNum = 0,
    MenuEntriesSprites = {},
    IconSprites = {},
    IconHighlightedSprites = {},
    IconDisabledSprites = {},

    BackgroundColor = { X = 0, Y = 0, Z = 0, W = 0.45 },
    PanelRect = { X = 1300, Y = 96, Width = 620, Height = 888 },
    PanelColor = { X = 0.03, Y = 0.05, Z = 0.12, W = 0.85 },
    HighlightColor = { X = 1, Y = 1, Z = 1, W = 0.14 },

    EntriesPos = { X = 1330, Y = 120 },
    EntrySpacing = 70,
    EntryWidth = 560,
    EntryHeight = 64,
    IconX = 20,
    TextX = 104,
    NormalTextAlpha = 0.8,
    DisabledTextAlpha = 0.3,
};

for i = 0, 11 do
    local y = math.floor(2 + i * 65.5 + 0.5);
    root.Sprites["SGSystemMenuIconDisabled" .. i] = {
        Sheet = "Data", Bounds = { X = 760, Y = y, Width = 62, Height = 62 }
    };
    root.Sprites["SGSystemMenuIcon" .. i] = {
        Sheet = "Data", Bounds = { X = 842, Y = y, Width = 62, Height = 62 }
    };
    root.Sprites["SGSystemMenuIconHighlighted" .. i] = {
        Sheet = "Data", Bounds = { X = 921, Y = y, Width = 62, Height = 62 }
    };
    root.Sprites["SGSystemMenuText" .. i] = {
        Sheet = "Data", Bounds = { X = 1000, Y = y, Width = 216, Height = 62 }
    };
    root.SystemMenu.IconDisabledSprites[i + 1] = "SGSystemMenuIconDisabled" .. i;
    root.SystemMenu.IconSprites[i + 1] = "SGSystemMenuIcon" .. i;
    root.SystemMenu.IconHighlightedSprites[i + 1] = "SGSystemMenuIconHighlighted" .. i;
    root.SystemMenu.MenuEntriesSprites[i + 1] = "SGSystemMenuText" .. i;
end

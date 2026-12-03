                                                                         
                                                               
                                                                           
                                                             
  
                                                                            
                                                                        
                   

root.TitleMenu = {
    Type = TitleMenuType.SG,
    DrawType = DrawComponentType.Main,

    BackgroundSprite = "TitleBackground",

    PressToStartSprite = "TitlePressEnter",
    PressToStartPos = { X = 100, Y = 768 },
    PressToStartAnimDurationIn = 0.9,
    PressToStartAnimDurationOut = 0.9,

                                                                 
                                          
    MenuEntriesNum = 4,
    MenuEntriesSprites = {},
    MenuEntriesHighlightedSprites = {},
    MainItemsPos = { X = 120, Y = 600 },
    MainItemsSpacing = 54,
    DimmedMainItemAlpha = 0.5,

                                                                             
                                                                   
    SubItemSprites = {},
    SubItemHighlightedSprites = {},
    SubItemDisabledSprites = {},
    SubItemsX = 342,
    SubItemsSpacing = 40,
    SubItemsMaxBottom = 866,                                     
};

root.Sprites["TitleBackground"] = {
    Sheet = "Title",
    Bounds = { X = 0, Y = 0, Width = 1920, Height = 1080 },
};

root.Sprites["TitlePressEnter"] = {
    Sheet = "Title",
    Bounds = { X = 134, Y = 1080, Width = 463, Height = 45 },
};

local mainRows = { { Y = 0, H = 49 }, { Y = 50, H = 48 }, { Y = 100, H = 48 }, { Y = 149, H = 48 } };
for i, row in ipairs(mainRows) do
    root.Sprites["TitleMain" .. i] = {
        Sheet = "Title",
        Bounds = { X = 1922, Y = row.Y, Width = 198, Height = row.H },
    };
    root.Sprites["TitleMainH" .. i] = {
        Sheet = "Title",
        Bounds = { X = 2123, Y = row.Y, Width = 198, Height = row.H },
    };
    root.TitleMenu.MenuEntriesSprites[i] = "TitleMain" .. i;
    root.TitleMenu.MenuEntriesHighlightedSprites[i] = "TitleMainH" .. i;
end

                                                                        
local subRows = {
    { Y = 199, Disabled = true },               
    { Y = 238, Disabled = true },          
    { Y = 277, Disabled = false },               
    { Y = 316, Disabled = false },               
    { Y = 355, Disabled = false },                  
    { Y = 394, Disabled = false },                  
    { Y = 433, Disabled = false },         
    { Y = 511, Disabled = true },            
    { Y = 550, Disabled = true },                 
};
for i, row in ipairs(subRows) do
    root.Sprites["TitleSubH" .. i] = {
        Sheet = "Title",
        Bounds = { X = 1930, Y = row.Y, Width = 277, Height = 37 },
    };
    root.Sprites["TitleSub" .. i] = {
        Sheet = "Title",
        Bounds = { X = 2218, Y = row.Y, Width = 277, Height = 37 },
    };
    root.Sprites["TitleSubD" .. i] = {
        Sheet = "Title",
        Bounds = { X = row.Disabled and 2506 or 2218, Y = row.Y, Width = 277, Height = 37 },
    };
    root.TitleMenu.SubItemSprites[i] = "TitleSub" .. i;
    root.TitleMenu.SubItemHighlightedSprites[i] = "TitleSubH" .. i;
    root.TitleMenu.SubItemDisabledSprites[i] = "TitleSubD" .. i;
end

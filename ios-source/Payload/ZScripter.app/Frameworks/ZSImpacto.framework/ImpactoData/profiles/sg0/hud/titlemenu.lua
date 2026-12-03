                                                                           
                                                                           
                                                                      
                                                                         
                                                                       
              
  
                                                                            
                                                                        
                   

root.TitleMenu = {
    Type = TitleMenuType.SG0,
    DrawType = DrawComponentType.Main,

    BackgroundSprite = "TitleBackground",

    LogoSprite = "TitleLogo",
    LogoPos = { X = 980, Y = 30 },
    LogoScale = 0.8,
    RingFrames = {},
    RingPos = { X = 1600, Y = -20 },
    RingScale = 0.42,
    RingFrameDuration = 1 / 30,

    PressToStartSprite = "TitlePressEnter",
    PressToStartPos = { X = 1185, Y = 960 },
    PressToStartAnimDurationIn = 0.9,
    PressToStartAnimDurationOut = 0.9,

                                                                         
                                                           
    MenuEntriesNum = 5,
    MenuEntriesSprites = {},
    MenuEntriesHighlightedSprites = {},
    MainItemsPos = { X = 1000, Y = 600 },
    MainItemsSpacing = 46,
    DimmedMainItemAlpha = 0.6,

                                                                          
                                                                       
    SubItemSprites = {},
    SubItemHighlightedSprites = {},
    SubItemsX = 1270,
    SubItemsSpacing = 46,
};

root.Sprites["TitleBackground"] = {
    Sheet = "Title",
    Bounds = { X = 0, Y = 0, Width = 1920, Height = 1080 },
};

root.Sprites["TitleLogo"] = {
    Sheet = "TitleLogo3",
    Bounds = { X = 40, Y = 1786, Width = 1072, Height = 290 },
};

root.Sprites["TitlePressEnter"] = {
    Sheet = "Title",
    Bounds = { X = 9, Y = 1428, Width = 470, Height = 47 },
};

                                                                       
                                 
local ringSheets = { { "TitleLogo1", 5 }, { "TitleLogo2", 5 }, { "TitleLogo3", 2 } };
local frame = 0;
for _, sheet in ipairs(ringSheets) do
    for row = 0, sheet[2] - 1 do
        for col = 0, 4 do
            local name = "TitleRing" .. frame;
            root.Sprites[name] = {
                Sheet = sheet[1],
                Bounds = { X = col * 768, Y = row * 768, Width = 768, Height = 768 },
            };
            root.TitleMenu.RingFrames[frame + 1] = name;
            frame = frame + 1;
        end
    end
end

local mainY = { 1090, 1132, 1173, 1215, 1256 };
for i = 0, 4 do
    root.Sprites["TitleMain" .. i] = {
        Sheet = "Title",
        Bounds = { X = 651, Y = mainY[i + 1], Width = 265, Height = 36 },
    };
    root.Sprites["TitleMainH" .. i] = {
        Sheet = "Title",
        Bounds = { X = 921, Y = mainY[i + 1], Width = 265, Height = 36 },
    };
    root.TitleMenu.MenuEntriesSprites[i + 1] = "TitleMain" .. i;
    root.TitleMenu.MenuEntriesHighlightedSprites[i + 1] = "TitleMainH" .. i;
end

for i = 0, 6 do
    local y = 1091 + 48 * i;
    root.Sprites["TitleSub" .. i] = {
        Sheet = "Title",
        Bounds = { X = 4, Y = y, Width = 312, Height = 36 },
    };
    root.Sprites["TitleSubH" .. i] = {
        Sheet = "Title",
        Bounds = { X = 328, Y = y, Width = 312, Height = 36 },
    };
    root.TitleMenu.SubItemSprites[i + 1] = "TitleSub" .. i;
    root.TitleMenu.SubItemHighlightedSprites[i + 1] = "TitleSubH" .. i;
end

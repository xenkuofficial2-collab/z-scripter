                                                                 
                                                                  
                                                                      
                                                                      
                                                                   
                         

root.SystemMenu = {
    Type = SystemMenuType.SG0,
    DrawType = DrawComponentType.SystemMenu,
    MenuEntriesNum = 0,
    MenuEntriesHNum = 0,

    FrameSprite = "SG0SysMenuFrame",
    GlassSprite = "SG0SysMenuGlass",
    BackingSprite = "SG0SysMenuBacking",
    ChainSprite = "SG0SysMenuChain",
    ItemSprites = {},
    ItemDisabledSprites = {},
    HighlightSprites = {},
};

local function sprite(name, x, y, w, h)
    root.Sprites[name] = {
        Sheet = "MenuChip",
        Bounds = { X = x, Y = y, Width = w, Height = h },
    };
    return name;
end

sprite("SG0SysMenuFrame", 0, 0, 1920, 1080);
sprite("SG0SysMenuGlass", 0, 1086, 1920, 1080);
sprite("SG0SysMenuBacking", 2784, 0, 360, 1080);
sprite("SG0SysMenuChain", 1926, 0, 588, 1080);

                                                                 
                                                    
local items = {
    { 2634, 1134, 222, 126 }, { 2520, 1248, 102, 66 },
    { 2634, 1284, 222, 126 }, { 2520, 1404, 102, 66 },
    { 2634, 1440, 222, 126 },
};
for i, r in ipairs(items) do
    root.SystemMenu.ItemSprites[i] =
        sprite("SG0SysMenuItem" .. i, r[1], r[2], r[3], r[4]);
    root.SystemMenu.ItemDisabledSprites[i] =
        sprite("SG0SysMenuItemGrey" .. i, r[1], r[2] + 480, r[3], r[4]);
end

                                                   
local highlights = {
    { 2634, 42, 144, 144 },  { 2520, 132, 108, 114 },
    { 2634, 198, 144, 144 }, { 2520, 288, 108, 114 },
    { 2634, 348, 144, 144 }, { 2634, 504, 144, 144 },
    { 2634, 660, 144, 144 }, { 2634, 810, 144, 144 },
    { 2520, 750, 108, 114 }, { 2520, 594, 108, 114 },
    { 2520, 900, 108, 114 }, { 2520, 444, 108, 114 },
};
for i, r in ipairs(highlights) do
    root.SystemMenu.HighlightSprites[i] =
        sprite("SG0SysMenuHighlight" .. i, r[1], r[2], r[3], r[4]);
end

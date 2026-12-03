root.SpriteSheets.ClearList = { Path = { Mount = "system", Id = 4 }, DesignWidth = 3072, DesignHeight = 1536 };

local function sprite(name, x, y, width, height)
    root.Sprites[name] = {
        Sheet = "ClearList",
        Bounds = { X = x, Y = y, Width = width, Height = height },
    };
    return name;
end

local menu = {
    Type = ClearListMenuType.SG,
    Background = sprite("ClearListBackground", 0, 0, 1920, 1080),
    LockedEnding = sprite("ClearListLocked", 1922, 1021, 786, 165),
    Endings = {},
    EndingFlags = { 0x326, 0x321, 0x322, 0x323, 0x324, 0x325 },
    EndingPositions = {},
    BackPosition = { X = 1740, Y = 1004 },
};

for i = 1, 6 do
    local row = i - 1;
    menu.Endings[i] = sprite("ClearListEnding" .. i, 1922, 169 * row + 2, 786, 165);
    menu.EndingPositions[i] = { X = 153 + 824 * (row % 2), Y = 318 + 202 * math.floor(row / 2) };
end

root.ExtraMenus = { ClearListMenu = menu };

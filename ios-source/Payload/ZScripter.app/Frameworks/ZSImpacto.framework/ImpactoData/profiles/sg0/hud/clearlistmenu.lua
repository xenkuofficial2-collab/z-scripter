root.SpriteSheets.ClearList = { Path = { Mount = "system", Id = 2 }, DesignWidth = 3072, DesignHeight = 2432 };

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
    Back = sprite("ClearListBack", 2845, 4, 170, 67),
    BackPosition = { X = 1734, Y = 993 },
    Endings = {},
    EndingFlags = { 0x321, 0x322, 0x323, 0x326, 0x324, 0x325 },
    EndingPositions = {},
    EndingLabels = {},
    EndingLabelPositions = {},
};

local portraitX = { 1927, 2226, 2525 };
local labelX = { 4, 307, 622, 910, 1191, 1480 };
local labelRight = { 301, 608, 898, 1180, 1469, 1763 };
for i = 1, 6 do
    local column = (i - 1) % 3;
    local row = math.floor((i - 1) / 3);
    local x = 74 + 298 * (i - 1);
    menu.Endings[i] = sprite("ClearListEnding" .. i, portraitX[column + 1], 934 * row + 2, 279, 924);
    menu.EndingPositions[i] = { X = x, Y = 50 };
    local width = labelRight[i] - labelX[i];
    menu.EndingLabels[i] = sprite("ClearListLabel" .. i, labelX[i], 2175, width, 251);
    menu.EndingLabelPositions[i] = { X = x + (279 - width) / 2, Y = 800 };
end

root.ExtraMenus = { ClearListMenu = menu };

                                                                          
root.SpriteSheets["Help00"] = { Path = { Mount = "manual", Id = 0 }, DesignWidth = 1920, DesignHeight = 1080 };
root.SpriteSheets["Help01"] = { Path = { Mount = "manual", Id = 1 }, DesignWidth = 1920, DesignHeight = 1080 };

root.HelpMenu = {
    Type = HelpMenuType.SG0,
    DrawType = DrawComponentType.SystemMenu,
    Pages = {},
};

for i, sheet in ipairs({ "Help00", "Help01" }) do
    local name = "SG0HelpPage" .. (i - 1);
    root.Sprites[name] = {
        Sheet = sheet,
        Bounds = { X = 0, Y = 0, Width = 1920, Height = 1080 },
    };
    root.HelpMenu.Pages[i] = name;
end

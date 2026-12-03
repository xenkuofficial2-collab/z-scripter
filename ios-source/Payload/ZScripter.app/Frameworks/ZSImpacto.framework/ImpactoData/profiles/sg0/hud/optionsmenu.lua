                                                                      
                                                                        
                                                                           
                                                                   
                                                                     
                                                 

root.OptionsMenu = {
    Type = OptionsMenuType.SG0,
    DrawType = DrawComponentType.SystemMenu,
    FadeInDuration = 0.27,
    FadeOutDuration = 0.27,

    BackgroundSprite = "SG0ConfigBackground",
    TabHighlightSprites = {},
    PageTitleSprites = {},
    LabelSprites = {},
    VoiceSprites = {},
    YesSprite = "SG0ConfigYes",
    NoSprite = "SG0ConfigNo",
    SceneSprite = "SG0ConfigScene",
    TriggerSprite = "SG0ConfigTrigger",
    BothSprite = "SG0ConfigBoth",
    NeverSprite = "SG0ConfigNever",
    ReadOnlySprite = "SG0ConfigReadOnly",
    AllSprite = "SG0ConfigAll",
    SliderFrameSprite = "SG0ConfigSliderFrame",
    SliderFillSprite = "SG0ConfigSliderFill",
    SliderKnobSprite = "SG0ConfigSliderKnob",
    VoiceOffSprite = "SG0ConfigVoiceOff",
    SelectRingSprite = "SG0ConfigSelectRing",
    RowGlowSprite = "SG0ConfigRowGlow",
    GuideBarSprite = "SG0ConfigGuideBar",
    GuideBarVoiceSprite = "SG0ConfigGuideBarVoice",
};

local function sprite(name, sheet, x, y, w, h)
    root.Sprites[name] = {
        Sheet = sheet,
        Bounds = { X = x, Y = y, Width = w, Height = h },
    };
    return name;
end

local function config(name, x, y, w, h)
    return sprite(name, "Config", x, y, w, h);
end

config("SG0ConfigBackground", 0, 0, 1920, 1080);

                                       
local tabs = { { 1936, 18 }, { 1936, 197 }, { 1936, 378 }, { 2427, 378 } };
for i, t in ipairs(tabs) do
    root.OptionsMenu.TabHighlightSprites[i] =
        config("SG0ConfigTab" .. i, t[1], t[2], 472, 145);
end

                                                                       
                  
local titles = {
    { 1936, 728, 432, 88 }, { 1936, 816, 432, 90 },
    { 1936, 906, 432, 90 }, { 1936, 998, 616, 88 },
};
for i, r in ipairs(titles) do
    root.OptionsMenu.PageTitleSprites[i] =
        config("SG0ConfigTitle" .. i, r[1], r[2], r[3], r[4]);
end

                                                                     
local labels = {
    { 1093, 814 },                              
    { 1163, 814 },                         
    { 1236, 480 },                   
    { 1451, 612 },              
    { 1525, 612 },                       
    { 1596, 734 },             
    { 1744, 612 },                
    { 1817, 612 },              
    { 1889, 612 },                       
    { 1961, 612 },                
    { 2030, 814 },              
    { 2102, 814 },              
};
for i, l in ipairs(labels) do
    root.OptionsMenu.LabelSprites[i] =
        config("SG0ConfigLabel" .. i, 1936, l[1], l[2], 54);
end

                                                                     
                                                         
local voiceRows = { 2173, 2252, 2329, 2408 };
local n = 0;
for r = 1, 4 do
    for c = 1, 4 do
        if not (r == 1 and c == 1) then
            n = n + 1;
            root.OptionsMenu.VoiceSprites[n] = config("SG0ConfigVoice" .. n,
                3 + 624 * (c - 1), voiceRows[r], 616, 75);
        end
    end
end

config("SG0ConfigYes", 2779, 1097, 82, 46);
config("SG0ConfigNo", 2926, 1097, 110, 46);
config("SG0ConfigScene", 2429, 1240, 134, 50);
config("SG0ConfigTrigger", 2589, 1240, 178, 50);
config("SG0ConfigBoth", 2790, 1240, 95, 50);
config("SG0ConfigNever", 2930, 1240, 106, 50);
config("SG0ConfigReadOnly", 2690, 1598, 200, 50);
config("SG0ConfigAll", 2949, 1598, 90, 50);

config("SG0ConfigSliderFrame", 2429, 59, 488, 56);
config("SG0ConfigSliderFill", 2436, 132, 474, 42);
config("SG0ConfigSliderKnob", 2931, 57, 100, 78);
config("SG0ConfigVoiceOff", 2436, 312, 474, 42);
config("SG0ConfigSelectRing", 2432, 200, 150, 100);
config("SG0ConfigRowGlow", 2528, 2199, 536, 210);

sprite("SG0ConfigGuideBar", "SysTips", 929, 1778, 959, 60);
sprite("SG0ConfigGuideBarVoice", "SysTips", 596, 1856, 1292, 60);

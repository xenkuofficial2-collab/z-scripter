                                                                
                                                                     
                                                                        
                                                                        
                                             

local function cfg(x, y, w, h)
    return { Sheet = "Config", Bounds = { X = x, Y = y, Width = w, Height = h } }
end

root.Sprites["ConfigBackground"] = cfg(0, 0, 1920, 1080);
root.Sprites["ConfigPage1"] = cfg(0, 1132, 955, 914);
root.Sprites["ConfigPage2"] = cfg(960, 1132, 945, 914);
root.Sprites["ConfigPage3"] = cfg(1915, 1132, 945, 914);
root.Sprites["ConfigGuideBarA"] = cfg(7, 1086, 1140, 40);
root.Sprites["ConfigGuideBarB"] = cfg(1375, 1086, 852, 40);
root.Sprites["ConfigSliderFill"] = cfg(1935, 10, 630, 12);
root.Sprites["ConfigSliderKnob"] = cfg(2596, 7, 20, 19);
root.Sprites["ConfigRowHighlight"] = cfg(1940, 586, 201, 67);
root.Sprites["ConfigSelectMark"] = cfg(1927, 43, 105, 94);
root.Sprites["ConfigSelectMarkSmall"] = cfg(2342, 52, 53, 48);
root.Sprites["ConfigYes"] = cfg(1927, 159, 31, 31);
root.Sprites["ConfigNo"] = cfg(1927, 196, 31, 31);
root.Sprites["ConfigReadOnly"] = cfg(1927, 303, 89, 31);
root.Sprites["ConfigAll"] = cfg(1927, 339, 60, 32);
root.Sprites["ConfigOnTrigger"] = cfg(1927, 375, 118, 31);
root.Sprites["ConfigOnScene"] = cfg(1927, 411, 119, 32);
root.Sprites["ConfigOnTriggerAndScene"] = cfg(1927, 447, 254, 32);
root.Sprites["ConfigWindowButton"] = cfg(1937, 523, 179, 47);
root.Sprites["ConfigFullscreenButton"] = cfg(2135, 523, 179, 47);

root.OptionsMenu = {
    Type = OptionsMenuType.SG,
                                                        
    DrawType = DrawComponentType.SystemMenu,
                                                                          
    FadeInDuration = 0.27,
    FadeOutDuration = 0.27,
    BackgroundSprite = "ConfigBackground",
    Page1Sprite = "ConfigPage1",
    Page2Sprite = "ConfigPage2",
    Page3Sprite = "ConfigPage3",
    GuideBarASprite = "ConfigGuideBarA",
    GuideBarBSprite = "ConfigGuideBarB",
    SliderFillSprite = "ConfigSliderFill",
    SliderKnobSprite = "ConfigSliderKnob",
    RowHighlightSprite = "ConfigRowHighlight",
    SelectMarkSprite = "ConfigSelectMark",
    SelectMarkSmallSprite = "ConfigSelectMarkSmall",
    YesSprite = "ConfigYes",
    NoSprite = "ConfigNo",
    ReadOnlySprite = "ConfigReadOnly",
    AllSprite = "ConfigAll",
    OnTriggerSprite = "ConfigOnTrigger",
    OnSceneSprite = "ConfigOnScene",
    OnTriggerAndSceneSprite = "ConfigOnTriggerAndScene",
    WindowButtonSprite = "ConfigWindowButton",
    FullscreenButtonSprite = "ConfigFullscreenButton",
                                                                       
                                              
    PagePosition = { X = 470, Y = 96 },
    PageStackOffset = 130,
    GuideBarY = 1030,
};

                                                                          
                                                                            
                                             
root.Sprites["ADVBox"] = {
    Sheet = "Data",
    Bounds = { X = 1150, Y = 1206, Width = 1920, Height = 330 },
};

                                              
root.Sprites["DialogueWaitIcon"] = {
    Sheet = "Data",
    Bounds = { X = 2, Y = 146, Width = 48, Height = 48 }
};

root.Sprites["PhoneBox"] = {
    Sheet = "Data",
    Bounds = { X = 3, Y = 955, Width = 929, Height = 285 },
};

root.Sprites["MesAutoButton"] = {
    Sheet = "Data", Bounds = { X = 1, Y = 722, Width = 108, Height = 40 } };
root.Sprites["MesSkipButton"] = {
    Sheet = "Data", Bounds = { X = 111, Y = 722, Width = 108, Height = 40 } };
root.Sprites["MesAutoButtonOn"] = {
    Sheet = "Data", Bounds = { X = 1, Y = 765, Width = 108, Height = 42 } };
root.Sprites["MesSkipButtonOn"] = {
    Sheet = "Data", Bounds = { X = 111, Y = 765, Width = 108, Height = 42 } };
root.Sprites["MesAutoIndicator"] = {
    Sheet = "Data", Bounds = { X = 444, Y = 147, Width = 111, Height = 35 } };
root.Sprites["MesSkipIndicator"] = {
    Sheet = "Data", Bounds = { X = 444, Y = 185, Width = 111, Height = 35 } };

root.Dialogue = {
    TipsMessageModeIdx = 7,

    REVMessageModeIdx = 9,
    REVColor = 0,
    REVNameColor = 24,
    REVOutlineMode = 2,
    REVNameOutlineMode = 2,
    ADVBoxSprite = "ADVBox",
    ADVBoxPos = { X = 0, Y = 750 },
    FadeOutDuration = 0.33,
    FadeInDuration = 0.33,
    TextFadeInDuration = 0.33,
    TextFadeOutDuration = 0.33,
    DialogueBoxCurrentType = DialogueBoxType.SG,
    NVLBoxMaxOpacity = 0.6,

                                                        
    PhoneBoxSprite = "PhoneBox",
    PhoneBoxPos = { X = 465, Y = 273 },

                                                                      
                                      
    AutoButtonSprite = "MesAutoButton",
    AutoButtonOnSprite = "MesAutoButtonOn",
    AutoButtonPos = { X = 1690, Y = 772 },
    SkipButtonSprite = "MesSkipButton",
    SkipButtonOnSprite = "MesSkipButtonOn",
    SkipButtonPos = { X = 1802, Y = 772 },
    AutoIndicatorSprite = "MesAutoIndicator",
    SkipIndicatorSprite = "MesSkipIndicator",
    IndicatorPos = { X = 1785, Y = 24 },
    IndicatorBlinkDuration = 1.2,

                                                                         
                                                                   
    NametagCurrentType = NametagType.SG0,
    NametagPosition = { X = 10, Y = 0 },
    NametagLeftSprite = "NametagLeftSprite",
    NametagRightSprite = "NametagRightSprite",

    WaitIconCurrentType = WaitIconType.Rotating,
    WaitIconSprite = "DialogueWaitIcon",
    KeyWaitIconPos = { X = 0, Y = 0 },
                                                     
    WaitIconOffset = { X = 6, Y = -48 },
    WaitIconAnimationDuration = 3.2,

    DialogueFont = "Default",
    SetFontSizeRatio = 1000.0,
    DefaultFontSize = 48,
    ColorTable = {
        {0xFFFFFF, 0x000000}, {0x5080FF, 0x000000},
        {0xFF7080, 0x000000}, {0xFFA0F8, 0x000000},
        {0x46FF80, 0x000000}, {0x90FFFF, 0x000000},
        {0xFFFF70, 0x000000}, {0x80FFC0, 0x000000},
        {0xFFB080, 0x000000}, {0xB080FF, 0x000000},
        {0x000000, 0x808080}, {0x000000, 0x5080FF},
        {0x000000, 0xFF7080}, {0x000000, 0xFFA0F8},
        {0x000000, 0x268840}, {0x000000, 0x409999},
        {0x000000, 0x888830}, {0x000000, 0x80FFC0},
        {0x000000, 0xFFB080}, {0x000000, 0xB080FF},
        {0xD0D0D0, 0x000000}, {0xD0D0FF, 0x000000},
        {0xFFD0D0, 0x000000}, {0xFFD0FF, 0x000000},
        {0xD0FFD0, 0x000000}, {0xD0FFFF, 0x000000},
        {0xFFFFD0, 0x000000}, {0xE8FFD0, 0x000000},
        {0xFFE8D0, 0x000000}, {0xD0E8FF, 0x000000},
        {0xFFFFFF, 0x808080}, {0xFFFFFF, 0x5080FF},
        {0xFFFFFF, 0xFF7080}, {0xFFFFFF, 0xFFA0F8},
        {0xFFFFFF, 0x46FF80}, {0xFFFFFF, 0x90FFFF},
        {0xFFFFFF, 0xFFFF70}, {0xFFFFFF, 0x80FFC0},
        {0xFFFFFF, 0xFFB080}, {0xFFFFFF, 0xB080FF},
        {0xFFEEEE, 0x000000}, {0xFFCCCC, 0x000000},
        {0xFFAAAA, 0x000000}, {0xFF9999, 0x000000},
        {0xFF8888, 0x000000}, {0xFFFF00, 0x000000},
        {0xFEF000, 0x000000}, {0xFF7777, 0x000000},
        {0xFF6666, 0x000000}, {0xFF5555, 0x000000},
        {0xFF4444, 0x000000}, {0xFF3333, 0x000000},
        {0xFF2222, 0x000000}, {0xFF0000, 0x000000},
        {0xDD0000, 0x000000}, {0xBB0000, 0x000000},
        {0xB00000, 0x000000}, {0xAA0000, 0x000000},
        {0x950000, 0x000000}, {0x808080, 0x000000},
        {0xAAAAAA, 0x000000}, {0xAAC1C9, 0x000000},
        {0x000000, 0x000000}, {0x000000, 0x000000},
        {0x000000, 0x000000}, {0x000000, 0x000000},
        {0x000000, 0x000000}, {0xF80B0B, 0x000000},
        {0xF8910B, 0x000000}, {0x33F12A, 0x000000}
    },
    MaxPageSize = 2000,
    PageCount = 3,
                                                                           
                                                                         
                                                                            
                                                               
    ColorTagIsUint8 = false,
    TextModesInfo = {
        ["0"] = {
                                                                      
                                                                
            MaxLineWidth = 1456,
        },
    }
};

                                                                       
                                                                 
root.Sprites["NametagLeftSprite"] = {
    Sheet = "Data",
    Bounds = { X = 1155, Y = 1181, Width = 290, Height = 20 }
};

root.Sprites["NametagRightSprite"] = {
    Sheet = "Data",
    Bounds = { X = 1451, Y = 1181, Width = 274, Height = 20 }
};

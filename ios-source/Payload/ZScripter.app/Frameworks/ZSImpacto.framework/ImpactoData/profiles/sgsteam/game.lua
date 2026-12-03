                                                                        

root.LayerCount = 100;
root.GameFeatures = GameFeature.Sc3VirtualMachine | GameFeature.Renderer2D | GameFeature.Input | GameFeature.Audio | GameFeature.Video;
root.DesignWidth = 1920;
root.DesignHeight = 1080;

root.UseWaveEffects = true;
root.WaveEffects = {
    WaveMaxCount = 20,
    BGWaveGridSize = { X = 160, Y = 90 },
};

root.WindowName = "STEINS;GATE";

root.CharaIsMvl = false;
root.LayFileBigEndian = false;
root.LayFileTexXMultiplier = 1;
root.LayFileTexYMultiplier = 1;

root.Vm = {
    StartScript = 2,
    StartScriptBuffer = 0,
    GameInstructionSet = InstructionSet.SGHD,
    UseReturnIds = true,

                                                                           
                                                   
    ScrWorkChaStructSize = 40,
    ScrWorkChaOffsetStructSize = 10,
    ScrWorkBgStructSize = 40,
    ScrWorkBgOffsetStructSize = 10,
};

include(root.BasePaths.RootProfilesDir .. '/common/scriptinput.lua');
include(root.BasePaths.RootProfilesDir .. '/common/scriptvars.lua');
include(root.BasePaths.RootProfilesDir .. '/sgsteam/scriptvars.lua');
include(root.BasePaths.RootProfilesDir .. '/sgsteam/savedata.lua');
include(root.BasePaths.RootProfilesDir .. '/sgsteam/tipssystem.lua');
include(root.BasePaths.RootProfilesDir .. '/sgsteam/vfs.lua');
include(root.BasePaths.RootProfilesDir .. '/sgsteam/sprites.lua');
include(root.BasePaths.RootProfilesDir .. '/common/animation.lua');
include(root.BasePaths.RootProfilesDir .. '/sgsteam/charset.lua');
include(root.BasePaths.RootProfilesDir .. '/sgsteam/font.lua');
include(root.BasePaths.RootProfilesDir .. '/sgsteam/dialogue.lua');
include(root.BasePaths.RootProfilesDir .. '/sgsteam/hud/datedisplay.lua');
include(root.BasePaths.RootProfilesDir .. '/sgsteam/hud/saveicon.lua');
include(root.BasePaths.RootProfilesDir .. '/sgsteam/hud/loadingdisplay.lua');
include(root.BasePaths.RootProfilesDir .. '/sgsteam/hud/backlogmenu.lua');
include(root.BasePaths.RootProfilesDir .. '/sgsteam/hud/optionsmenu.lua');
include(root.BasePaths.RootProfilesDir .. '/sgsteam/hud/sysmesboxdisplay.lua');
include(root.BasePaths.RootProfilesDir .. '/sgsteam/hud/titlemenu.lua');
include(root.BasePaths.RootProfilesDir .. '/sgsteam/hud/clearlistmenu.lua');
include(root.BasePaths.RootProfilesDir .. '/sgsteam/hud/systemmenu.lua');
include(root.BasePaths.RootProfilesDir .. '/sgsteam/hud/selectiondisplay.lua');
include(root.BasePaths.RootProfilesDir .. '/sgsteam/hud/tipsmenu.lua');
include(root.BasePaths.RootProfilesDir .. '/sgsteam/hud/tipsnotification.lua');
include(root.BasePaths.RootProfilesDir .. '/sgsteam/hud/phone.lua');
include(root.BasePaths.RootProfilesDir .. '/sgsteam/hud/savemenu.lua');
if root.Vfs.Mounts.manual then
    include(root.BasePaths.RootProfilesDir .. '/sg0/hud/helpmenu.lua');
end

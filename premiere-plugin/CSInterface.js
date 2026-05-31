/**************************************************************************************************
*
* ADOBE SYSTEMS INCORPORATED
* Copyright 2013 Adobe Systems Incorporated
* All Rights Reserved.
*
* NOTICE:  Adobe permits you to use, modify, and distribute this file in accordance with the
* terms of the Adobe license agreement accompanying it.  If you have received this file from a
* source other than Adobe, then your use, modification, or distribution of it requires the prior
* written permission of Adobe.
*
**************************************************************************************************/

/** CSInterface - v9.4.0 */

function CSEvent(type, scope, appId, extensionId) {
    this.type = type;
    this.scope = scope;
    this.appId = appId;
    this.extensionId = extensionId;
    this.data = "";
}

function SystemPath() {}
SystemPath.USER_DATA = "userData";
SystemPath.COMMON_FILES = "commonFiles";
SystemPath.MY_DOCUMENTS = "myDocuments";
SystemPath.APPLICATION = "application";
SystemPath.EXTENSION = "extension";
SystemPath.HOST_APPLICATION = "hostApplication";

function ColorType() {}
ColorType.RGB = "rgb";
ColorType.GRADIENT = "gradient";
ColorType.NONE = "none";

function RGBColor(red, green, blue, alpha) {
    this.red = red;
    this.green = green;
    this.blue = blue;
    this.alpha = alpha;
}

function Direction(x, y) { this.x = x; this.y = y; }
function GradientStop(offset, rgbColor) { this.offset = offset; this.rgbColor = rgbColor; }
function GradientColor(type, direction, numStops, gradientStopList) {
    this.type = type; this.direction = direction;
    this.numStops = numStops; this.gradientStopList = gradientStopList;
}
function UIColor(type, antialiasLevel, rgb, gradient) {
    this.type = type; this.antialiasLevel = antialiasLevel;
    this.rgb = rgb; this.gradient = gradient;
}
function AppSkinInfo(baseFontFamily, baseFontSize, appBarBackgroundColor,
                    panelBackgroundColor, appBarBackgroundColorSRGB,
                    panelBackgroundColorSRGB, systemHighlightColor) {
    this.baseFontFamily = baseFontFamily;
    this.baseFontSize = baseFontSize;
    this.appBarBackgroundColor = appBarBackgroundColor;
    this.panelBackgroundColor = panelBackgroundColor;
    this.appBarBackgroundColorSRGB = appBarBackgroundColorSRGB;
    this.panelBackgroundColorSRGB = panelBackgroundColorSRGB;
    this.systemHighlightColor = systemHighlightColor;
}
function HostEnvironment(appName, appVersion, appLocale, appUILocale, appId, isAppOnline, appSkinInfo) {
    this.appName = appName;
    this.appVersion = appVersion;
    this.appLocale = appLocale;
    this.appUILocale = appUILocale;
    this.appId = appId;
    this.isAppOnline = isAppOnline;
    this.appSkinInfo = appSkinInfo;
}
function HostCapabilities(EXTENDED_PANEL_MENU, EXTENDED_PANEL_ICONS, DELEGATE_APE_ENGINE, SUPPORT_HTML_EXTENSIONS, DISABLE_FLASH_EXTENSIONS) {
    this.EXTENDED_PANEL_MENU = EXTENDED_PANEL_MENU;
    this.EXTENDED_PANEL_ICONS = EXTENDED_PANEL_ICONS;
    this.DELEGATE_APE_ENGINE = DELEGATE_APE_ENGINE;
    this.SUPPORT_HTML_EXTENSIONS = SUPPORT_HTML_EXTENSIONS;
    this.DISABLE_FLASH_EXTENSIONS = DISABLE_FLASH_EXTENSIONS;
}
function ApiVersion(major, minor, micro) { this.major = major; this.minor = minor; this.micro = micro; }
function MenuItemStatus(menuItemLabel, enabled, checked) {
    this.menuItemLabel = menuItemLabel; this.enabled = enabled; this.checked = checked;
}
function ContextMenuItemStatus(menuItemID, enabled, checked) {
    this.menuItemID = menuItemID; this.enabled = enabled; this.checked = checked;
}

function CSInterface() {
    this.hostEnvironment = this.getHostEnvironment();
}

CSInterface.THEME_COLOR_CHANGED_EVENT = "com.adobe.csxs.events.ThemeColorChanged";
CSInterface.prototype.getHostEnvironment = function () {
    try {
        this.hostEnvironment = JSON.parse(window.__adobe_cep__.getHostEnvironment());
    } catch (e) {
        // window.__adobe_cep__ unavailable → caller will fall back to browser-preview mode
        throw e;
    }
    return this.hostEnvironment;
};
CSInterface.prototype.closeExtension = function () { window.__adobe_cep__.closeExtension(); };
CSInterface.prototype.getSystemPath = function (pathType) {
    var path = decodeURI(window.__adobe_cep__.getSystemPath(pathType));
    var OSVersion = this.getOSInformation();
    if (OSVersion.indexOf("Windows") >= 0) { path = path.replace("file:///", ""); }
    else if (OSVersion.indexOf("Mac") >= 0) { path = path.replace("file://", ""); }
    return path;
};
CSInterface.prototype.evalScript = function (script, callback) {
    if (callback === null || callback === undefined) { callback = function (result) {}; }
    window.__adobe_cep__.evalScript(script, callback);
};
CSInterface.prototype.getApplicationID = function () {
    return this.hostEnvironment.appId;
};
CSInterface.prototype.getExtensions = function (extensionIds) {
    var extensionIdsStr = extensionIds ? JSON.stringify(extensionIds) : "";
    var extensionsStr = window.__adobe_cep__.getExtensions(extensionIdsStr);
    var extensions = JSON.parse(extensionsStr);
    return extensions;
};
CSInterface.prototype.getNetworkPreferences = function () {
    var result = window.__adobe_cep__.getNetworkPreferences();
    return JSON.parse(result);
};
CSInterface.prototype.initResourceBundle = function () {
    var resourceBundle = JSON.parse(window.__adobe_cep__.initResourceBundle());
    var resElms = document.querySelectorAll("[data-locale]");
    for (var n = 0; n < resElms.length; n++) {
        var resEl = resElms[n];
        var resKey = resEl.dataset.locale;
        for (var key in resourceBundle) {
            if (key.indexOf(resKey) === 0) {
                var resValue = resourceBundle[key];
                resEl.innerHTML = resValue;
                break;
            }
        }
    }
    return resourceBundle;
};
CSInterface.prototype.dumpInstallationInfo = function () { return window.__adobe_cep__.dumpInstallationInfo(); };
CSInterface.prototype.getOSInformation = function () {
    var userAgent = navigator.userAgent;
    if ((navigator.platform === "Win32") || (navigator.platform === "Windows")) {
        var winVersion = "Windows";
        if (userAgent.indexOf("Windows") >= 0) {
            var startIndex = userAgent.indexOf("Windows");
            var endIndex = userAgent.indexOf(";", startIndex);
            winVersion = userAgent.substring(startIndex, endIndex);
        }
        return winVersion;
    }
    else if ((navigator.platform === "MacIntel") || (navigator.platform === "Macintosh")) {
        var result = "Macintosh";
        if (userAgent.indexOf("Mac OS") >= 0) {
            var startIndex2 = userAgent.indexOf("Mac OS");
            var endIndex2 = userAgent.indexOf(")", startIndex2);
            result = userAgent.substring(startIndex2, endIndex2);
        }
        return result;
    }
    return "Unknown Operation System";
};
CSInterface.prototype.openURLInDefaultBrowser = function (url) {
    window.cep.util.openURLInDefaultBrowser(url);
};
CSInterface.prototype.getExtensionID = function () { return window.__adobe_cep__.getExtensionId(); };
CSInterface.prototype.getScaleFactor = function () { return window.__adobe_cep__.getScaleFactor(); };
CSInterface.prototype.setScaleFactorChangedHandler = function (handler) { window.__adobe_cep__.setScaleFactorChangedHandler(handler); };
CSInterface.prototype.getCurrentApiVersion = function () { return JSON.parse(window.__adobe_cep__.getCurrentApiVersion()); };
CSInterface.prototype.setPanelFlyoutMenu = function (menu) { window.__adobe_cep__.invokeSync("setPanelFlyoutMenu", menu); };
CSInterface.prototype.updatePanelMenuItem = function (menuItemLabel, enabled, checked) {
    var ret = false;
    if (this.getHostCapabilities().EXTENDED_PANEL_MENU) {
        var itemStatus = new MenuItemStatus(menuItemLabel, enabled, checked);
        ret = window.__adobe_cep__.invokeSync("updatePanelMenuItem", JSON.stringify(itemStatus));
    }
    return ret;
};
CSInterface.prototype.setContextMenu = function (menu, callback) { window.__adobe_cep__.invokeAsync("setContextMenu", menu, callback); };
CSInterface.prototype.setContextMenuByJSON = function (menu, callback) { window.__adobe_cep__.invokeAsync("setContextMenuByJSON", menu, callback); };
CSInterface.prototype.updateContextMenuItem = function (menuItemID, enabled, checked) {
    var itemStatus = new ContextMenuItemStatus(menuItemID, enabled, checked);
    var ret = window.__adobe_cep__.invokeSync("updateContextMenuItem", JSON.stringify(itemStatus));
    return ret;
};
CSInterface.prototype.isWindowVisible = function () { return window.__adobe_cep__.invokeSync("isWindowVisible", ""); };
CSInterface.prototype.resizeContent = function (width, height) { window.__adobe_cep__.resizeContent(width, height); };
CSInterface.prototype.registerInvalidCertificateCallback = function (callback) { return window.__adobe_cep__.registerInvalidCertificateCallback(callback); };
CSInterface.prototype.registerKeyEventsInterest = function (keyEventsInterest) { return window.__adobe_cep__.registerKeyEventsInterest(keyEventsInterest); };
CSInterface.prototype.setWindowTitle = function (title) { window.__adobe_cep__.invokeSync("setWindowTitle", title); };
CSInterface.prototype.getWindowTitle = function () { return window.__adobe_cep__.invokeSync("getWindowTitle", ""); };
CSInterface.prototype.addEventListener = function (type, listener, obj) { window.__adobe_cep__.addEventListener(type, listener, obj); };
CSInterface.prototype.removeEventListener = function (type, listener, obj) { window.__adobe_cep__.removeEventListener(type, listener, obj); };
CSInterface.prototype.requestOpenExtension = function (extensionId, params) { window.__adobe_cep__.requestOpenExtension(extensionId, params); };
CSInterface.prototype.dispatchEvent = function (event) {
    if (typeof event.data === "object") { event.data = JSON.stringify(event.data); }
    window.__adobe_cep__.dispatchEvent(event);
};
CSInterface.prototype.getHostCapabilities = function () { return JSON.parse(window.__adobe_cep__.getHostCapabilities()); };

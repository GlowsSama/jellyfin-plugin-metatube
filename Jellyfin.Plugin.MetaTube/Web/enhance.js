(function () {
    "use strict";

    if (window.__metaTubeEnhanceLoaded) {
        return;
    }
    window.__metaTubeEnhanceLoaded = true;

    var PLUGIN_ID = "01cc53ec-c415-4108-bbd4-a684a9801a32";
    var currentScript = document.currentScript || document.querySelector('script[src*="metatube-enhance.js"]');
    var scriptSrc = currentScript && currentScript.src ? currentScript.src : "";
    var baseUrl = scriptSrc ? scriptSrc.replace(/[^/]*$/, "") : "/web/";
    var versionMatch = /[?&]v=([^&]+)/.exec(scriptSrc);
    var assetVersion = versionMatch ? versionMatch[1] : String(Date.now());

    function assetUrl(name) {
        return baseUrl + name + "?v=" + encodeURIComponent(assetVersion);
    }

    function applyCachedDetailBeautify() {
        try {
            var raw = localStorage.getItem("metatube.enhance.detailBeautify");
            if (!raw) {
                return;
            }
            var cached = JSON.parse(raw);
            if (cached && cached.enabled === true) {
                var link = document.createElement("link");
                link.id = "mt-detail-beautify";
                link.rel = "stylesheet";
                link.type = "text/css";
                link.href = assetUrl("metatube-detail-beautify.css");
                (document.head || document.documentElement).appendChild(link);
            }
        } catch (e) {
        }
    }

    applyCachedDetailBeautify();
    applyCachedCustomAccent();

    function addStyleLink(id, href) {
        if (document.getElementById(id)) {
            return;
        }
        var link = document.createElement("link");
        link.id = id;
        link.rel = "stylesheet";
        link.type = "text/css";
        link.href = href;
        (document.head || document.documentElement).appendChild(link);
    }

    function addStyleText(id, css) {
        if (!css || !String(css).trim() || document.getElementById(id)) {
            return;
        }
        var style = document.createElement("style");
        style.id = id;
        style.type = "text/css";
        style.textContent = css;
        (document.head || document.documentElement).appendChild(style);
    }

    function setStyleText(id, css) {
        var style = document.getElementById(id);
        if (!css || !String(css).trim()) {
            if (style && style.parentNode) {
                style.parentNode.removeChild(style);
            }
            return;
        }
        if (!style) {
            style = document.createElement("style");
            style.id = id;
            style.type = "text/css";
            (document.head || document.documentElement).appendChild(style);
        }
        style.textContent = css;
    }

    function normalizeAccentColor(value) {
        var text = String(value == null ? "" : value).trim();
        if (!text) {
            return "";
        }
        if (text.charAt(0) !== "#") {
            text = "#" + text;
        }
        if (/^#[0-9a-fA-F]{3}$/.test(text)) {
            text = "#" + text.charAt(1) + text.charAt(1) + text.charAt(2) + text.charAt(2) + text.charAt(3) + text.charAt(3);
        }
        if (!/^#[0-9a-fA-F]{6}$/.test(text)) {
            return "";
        }
        return text.toUpperCase();
    }

    function hexToHsl(hex) {
        var r = parseInt(hex.slice(1, 3), 16) / 255;
        var g = parseInt(hex.slice(3, 5), 16) / 255;
        var b = parseInt(hex.slice(5, 7), 16) / 255;
        var max = Math.max(r, g, b);
        var min = Math.min(r, g, b);
        var h = 0;
        var s = 0;
        var l = (max + min) / 2;
        var d = max - min;
        if (d > 0) {
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            if (max === r) {
                h = (g - b) / d + (g < b ? 6 : 0);
            } else if (max === g) {
                h = (b - r) / d + 2;
            } else {
                h = (r - g) / d + 4;
            }
            h *= 60;
        }
        return {
            h: Math.round(h * 100) / 100,
            s: Math.round(s * 10000) / 100,
            l: Math.round(l * 10000) / 100
        };
    }

    function buildCustomAccentCss(color) {
        var hex = normalizeAccentColor(color);
        if (!hex) {
            return "";
        }
        var hsl = hexToHsl(hex);
        var lightBg = hsl.l > 48 ? "hsl(" + hsl.h + ", " + hsl.s + "%, 42%)" : hex;
        return ":root {" +
            "--theme-primary-color-hue: " + hsl.h + " !important;" +
            "--theme-primary-color-saturation: " + hsl.s + "% !important;" +
            "--theme-primary-color-lightness: " + hsl.l + "% !important;" +
            "--theme-accent-text-color-darkbg: " + hex + " !important;" +
            "--theme-accent-text-color-lightbg: " + lightBg + " !important;" +
            "--theme-accent-text-color-darkbg-alt: " + hex + " !important;" +
            "--theme-accent-text-color-lightbg-alt: " + lightBg + " !important;" +
            "}";
    }

    function applyCustomAccent(value) {
        var css = buildCustomAccentCss(value);
        setStyleText("mt-custom-accent", css);
    }

    function applyCachedCustomAccent() {
        try {
            var raw = localStorage.getItem("metatube.enhance.customAccent");
            if (!raw) {
                return;
            }
            var cached = null;
            try {
                cached = JSON.parse(raw);
            } catch (e) {
                localStorage.removeItem("metatube.enhance.customAccent");
                return;
            }
            var userId = getUserId();
            if (!cached || typeof cached !== "object" || !userId ||
                String(cached.userId || "") !== String(userId)) {
                return;
            }
            applyCustomAccent(cached.color || "");
        } catch (e) {
        }
    }

    window.__metaTubeApplyCustomAccent = applyCustomAccent;

    function addScript(id, src, onload) {
        if (document.getElementById(id)) {
            if (onload) {
                onload();
            }
            return;
        }
        var script = document.createElement("script");
        script.id = id;
        script.src = src;
        script.async = false;
        script.onload = function () {
            if (onload) {
                onload();
            }
        };
        script.onerror = function () {
            console.error("[MetaTube 增强] 脚本加载失败: " + src);
        };
        (document.body || document.documentElement).appendChild(script);
    }

    function whenAppReady(callback) {
        var started = Date.now();
        (function check() {
            var ready = document.readyState !== "loading" &&
                window.Emby && window.ApiClient;
            if (ready || Date.now() - started > 15000) {
                callback();
                return;
            }
            setTimeout(check, 120);
        })();
    }

    function runCustomJs(code) {
        if (!code || !String(code).trim()) {
            return;
        }
        whenAppReady(function () {
            setTimeout(function () {
                try {
                    (0, eval)(String(code));
                    console.warn("[MetaTube 个性化管理] 自定义 JavaScript 已加载");
                } catch (error) {
                    console.error("[MetaTube 个性化管理] 自定义 JavaScript 执行失败", error);
                }
            }, 120);
        });
    }

    function parseEntries(raw) {
        if (!raw) {
            return [];
        }
        try {
            var value = JSON.parse(raw);
            return Array.isArray(value) ? value : [];
        } catch (e) {
            return [];
        }
    }

    function isEntryEnabled(entry) {
        return entry && entry.state !== "off" && entry.state !== false && entry.enabled !== false;
    }

    function getUserId() {
        try {
            return window.ApiClient && ApiClient.getCurrentUserId ? ApiClient.getCurrentUserId() : "";
        } catch (e) {
            return "";
        }
    }

    function resolveUserConfig(config) {
        config = config || {};
        var user = null;
        try {
            var map = JSON.parse(config.UserEnhanceSettings || "{}") || {};
            var userId = getUserId();
            user = userId && map[userId] ? map[userId] : null;
        } catch (e) {
            user = null;
        }
        function boolKey(key) {
            if (user && typeof user[key] === "boolean") {
                return user[key];
            }
            return config[key] === true;
        }
        function rawKey(key, fallback) {
            if (user && Object.prototype.hasOwnProperty.call(user, key) && user[key] !== undefined && user[key] !== null) {
                return user[key];
            }
            if (config[key] !== undefined && config[key] !== null) {
                return config[key];
            }
            return fallback;
        }
        return {
            EnableDetailBeautify: boolKey("EnableDetailBeautify"),
            EnableHomeBeautify: boolKey("EnableHomeBeautify"),
            EnableHomeBeautifyLibraryTitle: boolKey("EnableHomeBeautifyLibraryTitle"),
            EnableExternalPlayer: boolKey("EnableExternalPlayer"),
            EnableDanmaku: boolKey("EnableDanmaku"),
            ExternalPlayerButtons: rawKey("ExternalPlayerButtons", ""),
            ExternalPlayerIconOnly: boolKey("ExternalPlayerIconOnly"),
            CustomCss: rawKey("CustomCss", ""),
            CustomCssEntries: rawKey("CustomCssEntries", ""),
            CustomJs: rawKey("CustomJs", ""),
            CustomJsEntries: rawKey("CustomJsEntries", ""),
            CustomAccentColor: rawKey("CustomAccentColor", "")
        };
    }

    function applyConfig(config) {
        config = resolveUserConfig(config);

        applyCustomAccent(config.CustomAccentColor || "");
        try {
            localStorage.setItem("metatube.enhance.customAccent", JSON.stringify({
                userId: getUserId(),
                color: config.CustomAccentColor || ""
            }));
        } catch (e) {
        }

        if (config.CustomCss) {
            addStyleText("mt-custom-css", config.CustomCss);
        }
        parseEntries(config.CustomCssEntries).forEach(function (entry, index) {
            if (isEntryEnabled(entry) && entry.content) {
                addStyleText("mt-custom-css-" + index, entry.content);
            }
        });

        try {
            localStorage.setItem("metatube.enhance.detailBeautify", JSON.stringify({
                enabled: config.EnableDetailBeautify === true
            }));
        } catch (e) {
        }

        if (config.EnableDetailBeautify === true) {
            addStyleLink("mt-detail-beautify", assetUrl("metatube-detail-beautify.css"));
            addScript("mt-detail-genres-js", assetUrl("metatube-detail-genres.js"));
        } else {
            var detailCssLink = document.getElementById("mt-detail-beautify");
            if (detailCssLink && detailCssLink.parentNode) {
                detailCssLink.parentNode.removeChild(detailCssLink);
            }
        }

        if (config.EnableHomeBeautify === true) {
            addStyleLink("mt-home-beautify", assetUrl("metatube-home-beautify.css"));
            if (config.EnableHomeBeautifyLibraryTitle !== true) {
                addStyleText("mt-home-beautify-no-title",
                    ".view:not(.hide) .section0 .cardText{display:none!important;}");
            }
        }

        whenAppReady(function () {
            if (config.EnableHomeBeautify === true) {
                addScript("mt-home-beautify-js", assetUrl("metatube-home-beautify.js"));
            }
            if (config.EnableExternalPlayer === true) {
                window.__metaTubeExternalPlayerIconOnly = config.ExternalPlayerIconOnly === true;
                if (config.ExternalPlayerButtons === "__none__") {
                    window.__metaTubeExternalPlayerFilter = [];
                } else if (config.ExternalPlayerButtons) {
                    window.__metaTubeExternalPlayerFilter = String(config.ExternalPlayerButtons)
                        .split(",").map(function (x) { return x.trim(); }).filter(function (id) {
                            return !!id && id !== "hideByOS" && id !== "iconOnly" && id !== "notCurrentPot";
                        });
                } else {
                    window.__metaTubeExternalPlayerFilter = ["embyPot", "embyIINA", "embyMPV", "embyInfuse", "embySenPlayer"];
                }
                addScript("mt-external-player-js", assetUrl("metatube-external-player.js"));
            }
            if (config.EnableDanmaku === true) {
                addScript("mt-danmaku-js", assetUrl("metatube-danmaku.js"));
            }
            if (config.CustomJs) {
                runCustomJs(config.CustomJs);
            }
            parseEntries(config.CustomJsEntries).forEach(function (entry) {
                if (isEntryEnabled(entry) && entry.content) {
                    runCustomJs(entry.content);
                }
            });
        });
    }

    function getToken() {
        try {
            return window.ApiClient && ApiClient.accessToken ? ApiClient.accessToken() : "";
        } catch (e) {
            return "";
        }
    }

    function whenApiReady(callback) {
        var started = Date.now();
        (function check() {
            var token = getToken();
            if (token || Date.now() - started > 20000) {
                callback(token);
                return;
            }
            setTimeout(check, 300);
        })();
    }

    whenApiReady(function (token) {
        applyCachedCustomAccent();
        fetch("/emby/Plugins/" + PLUGIN_ID + "/Configuration", {
            cache: "no-store",
            headers: {
                Accept: "application/json",
                "X-Emby-Token": token
            }
        })
            .then(function (response) {
                if (!response.ok) {
                    throw new Error("HTTP " + response.status);
                }
                return response.json();
            })
            .then(applyConfig)
            .catch(function (error) {
                console.error("[MetaTube 增强] 读取插件配置失败", error);
                try {
                    var cachedLink = document.getElementById("mt-detail-beautify");
                    if (cachedLink && cachedLink.parentNode) {
                        cachedLink.parentNode.removeChild(cachedLink);
                    }
                    localStorage.removeItem("metatube.enhance.detailBeautify");
                    var cachedAccentStyle = document.getElementById("mt-custom-accent");
                    if (cachedAccentStyle && cachedAccentStyle.parentNode) {
                        cachedAccentStyle.parentNode.removeChild(cachedAccentStyle);
                    }
                    localStorage.removeItem("metatube.enhance.customAccent");
                } catch (e) {
                }
            });
    });
})();

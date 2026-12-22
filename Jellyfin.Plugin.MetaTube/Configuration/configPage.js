// 由 configPage.html 的 // __SETUP_BEGIN__ ... // __SETUP_END__ 之间的脚本生成（见 /tmp/gen_configpage_js.py）。
// Emby 注入页面 HTML 时不会执行内联 <script>，所以通过 data-controller="__plugin/MetaTubejs" 加载本模块。
define([], function () {
    function metaTubeSetup() {
        if (window.__metaTubeSetupDone) {
            return;
        }
        window.__metaTubeSetupDone = true;
        var MetaTubePluginConfig = {
            pluginUniqueId: "01cc53ec-c415-4108-bbd4-a684a9801a32"
        };

        var MetaTubeMovieProviders = [
            "AVBASE",
            "FANZA",
            "DUGA",
            "MGS",
            "Getchu",
            "SOD",
            "FALENO",
            "DAHLIA",
            "AV-LEAGUE",
            "Pcolle",
            "AVE",
            "Caribbeancom",
            "CaribbeancomPR",
            "10musume",
            "1Pondo",
            "HEYZO",
            "TOKYO-HOT",
            "H0930",
            "C0930",
            "H4610",
            "KIN8",
            "PACOPACOMAMA",
            "MURAMURA",
            "MYWIFE",
            "HeyDouga",
            "Gcolle",
            "FC2",
            "FC2PPVDB",
            "fc2hub",
            "Fantia",
            "FantiaPost",
            "MadouQu",
            "7MMTV",
            "MissAV",
            "JavVerse",
            "JavLibrary",
            "JavBus",
            "JAVFREE",
            "123AV",
            "AVMOO",
            "AVSOX",
            "AVFan",
            "Manko",
            "ThePornDBScene",
            "ThePornDBMovie"
        ];

        var MetaTubeJavDbReplacementOptions = [
            { value: "tags", label: "标签（系列）", configKey: "ReplaceJavDbTags" },
            { value: "studios", label: "工作室（厂牌、发行商）", configKey: "ReplaceJavDbStudios" },
            { value: "rating", label: "评分", configKey: "ReplaceJavDbRating" }
        ];

        function splitMovieProviderFilter(value) {
            var providers = [];
            (value || "").split(",").forEach(function (provider) {
                provider = provider.trim();
                if (provider && provider.toLowerCase() !== "javdb" && !providers.some(function (item) {
                    return item.toLowerCase() === provider.toLowerCase();
                })) {
                    providers.push(provider);
                }
            });
            return providers;
        }

        function metaTubeSetChecked(page, selector, checked) {
            var el = page.querySelector(selector);
            if (el) {
                el.checked = !!checked;
            }
        }

        function normalizeJavDbAuthorization(value) {
            value = (value || "").trim();
            return value.toLowerCase().indexOf("authorization:") === 0 ? value : "";
        }

        function addMovieProviderOption(container, provider) {
            var label = document.createElement("label");
            label.className = "metaTubeProviderFilterOption emby-checkbox-label";

            var input = document.createElement("input", { is: "emby-checkbox" });
            input.type = "checkbox";
            input.className = "metaTubeMovieProviderFilterOption";
            input.value = provider;

            var text = document.createElement("span");
            text.textContent = provider;

            label.appendChild(input);
            label.appendChild(text);
            container.appendChild(label);
        }

        function addJavDbReplacementOption(container, option) {
            var label = document.createElement("label");
            label.className = "metaTubeProviderFilterOption emby-checkbox-label";

            var input = document.createElement("input", { is: "emby-checkbox" });
            input.type = "checkbox";
            input.className = "metaTubeJavDbReplacementOption";
            input.value = option.value;

            var text = document.createElement("span");
            text.textContent = option.label;

            label.appendChild(input);
            label.appendChild(text);
            container.appendChild(label);
        }

        function getSelectedGenreMergeProviders() {
            return $('.metaTubeGenreMergeOption:checked').map(function () {
                return this.value;
            }).get();
        }

        function updateGenreMergeProviderState() {
            var selected = getSelectedGenreMergeProviders();
            $('#genreMergeProviderCount').text("已选择 " + selected.length + " / 5 个");
        }

        function renderGenreMergeProviders(value, remoteProviders) {
            var options = $('#genreMergeProviderOptions');
            var ordered = [];
            var add = function (provider) {
                provider = (provider || "").trim();
                if (provider && provider.toLowerCase() !== "javdb" &&
                    !ordered.some(function (item) { return item.toLowerCase() === provider.toLowerCase(); })) {
                    ordered.push(provider);
                }
            };
            splitMovieProviderFilter(value).forEach(add);
            MetaTubeMovieProviders.forEach(add);
            (remoteProviders || []).forEach(add);
            options.empty();
            ordered.forEach(function (provider) {
                var label = document.createElement("label");
                label.className = "metaTubeProviderFilterOption emby-checkbox-label";
                var input = document.createElement("input", { is: "emby-checkbox" });
                input.type = "checkbox";
                input.className = "metaTubeGenreMergeOption";
                input.value = provider;
                var text = document.createElement("span");
                text.textContent = provider;
                label.appendChild(input);
                label.appendChild(text);
                options[0].appendChild(label);
            });
            splitMovieProviderFilter(value).forEach(function (provider) {
                $('.metaTubeGenreMergeOption').filter(function () {
                    return this.value.toLowerCase() === provider.toLowerCase();
                }).prop("checked", true);
            });
            options.off(".metaTubeGenreMerge")
                .on("change.metaTubeGenreMerge", ".metaTubeGenreMergeOption", function () {
                    if (getSelectedGenreMergeProviders().length > 5) {
                        this.checked = false;
                    }
                    updateGenreMergeProviderState();
                });
            updateGenreMergeProviderState();
        }

        function getSelectedMovieProviders() {
            return $('.metaTubeMovieProviderFilterOption:checked').map(function () {
                return this.value;
            }).get();
        }

        function getSelectedJavDbReplacementFields() {
            return $('.metaTubeJavDbReplacementOption:checked').map(function () {
                return this.value;
            }).get();
        }

        function updateMovieProviderFilterState() {
            var selected = getSelectedMovieProviders();
            var total = $('.metaTubeMovieProviderFilterOption').length;
            var allProviders = $('#chkAllMovieProviders');

            $('#movieProviderFilterSummary').text("");
            $('#movieProviderFilterCount').text("已选择 " + selected.length + " 个");
            allProviders.prop("checked", total > 0 && selected.length === total);
            allProviders.prop("indeterminate", selected.length > 0 && selected.length < total);
        }

        function getRemoteMovieProviderNames(payload) {
            var data = payload && payload.data ? payload.data : payload;
            var providers = data && data.movie_providers;
            if (!providers) {
                return [];
            }

            return Array.isArray(providers) ? providers : Object.keys(providers);
        }

        function loadRemoteMovieProviders(config) {
            var server = (config.Server || "").trim().replace(/\/+$/, "");
            if (!server || typeof fetch !== "function") {
                return Promise.resolve([]);
            }

            var headers = { Accept: "application/json" };
            if (config.Token) {
                headers.Authorization = "Bearer " + config.Token;
            }

            return fetch(server + "/v1/providers", {
                method: "GET",
                headers: headers
            }).then(function (response) {
                if (!response.ok) {
                    throw new Error("HTTP " + response.status);
                }

                return response.json();
            }).then(getRemoteMovieProviderNames).catch(function (error) {
                console.warn("Unable to load MetaTube providers:", error);
                return [];
            });
        }

        function renderMovieProviderFilter(value, remoteProviders) {
            var options = $('#movieProviderFilterOptions');
            var orderedProviders = [];
            var addProvider = function (provider) {
                provider = (provider || "").trim();
                if (provider &&
                    provider.toLowerCase() !== "javdb" &&
                    !orderedProviders.some(function (item) {
                    return item.toLowerCase() === provider.toLowerCase();
                })) {
                    orderedProviders.push(provider);
                }
            };

            splitMovieProviderFilter(value).forEach(addProvider);
            MetaTubeMovieProviders.forEach(addProvider);
            (remoteProviders || []).forEach(addProvider);
            options.empty();

            var selectAllLabel = document.createElement("label");
            selectAllLabel.className =
                "metaTubeProviderFilterOption metaTubeProviderSelectAll emby-checkbox-label";

            var selectAll = document.createElement("input", { is: "emby-checkbox" });
            selectAll.id = "chkAllMovieProviders";
            selectAll.type = "checkbox";
            selectAllLabel.appendChild(selectAll);

            var selectAllText = document.createElement("span");
            selectAllText.textContent = "全选";
            selectAllLabel.appendChild(selectAllText);
            options[0].appendChild(selectAllLabel);

            orderedProviders.forEach(function (provider) {
                addMovieProviderOption(options[0], provider);
            });

            splitMovieProviderFilter(value).forEach(function (provider) {
                $('.metaTubeMovieProviderFilterOption').filter(function () {
                    return this.value.toLowerCase() === provider.toLowerCase();
                }).prop("checked", true);
            });

            options.off(".metaTubeProviderFilter")
                .on("change.metaTubeProviderFilter", ".metaTubeMovieProviderFilterOption",
                    updateMovieProviderFilterState);
            $('#chkAllMovieProviders').off(".metaTubeProviderFilter")
                .on("change.metaTubeProviderFilter", function () {
                    $('.metaTubeMovieProviderFilterOption').prop("checked", this.checked);
                    updateMovieProviderFilterState();
                });

            updateMovieProviderFilterState();
        }

        function updateJavDbReplacementFilterState() {
            var selected = getSelectedJavDbReplacementFields();
            var selectedLabels = MetaTubeJavDbReplacementOptions
                .filter(function (option) {
                    return selected.indexOf(option.value) !== -1;
                })
                .map(function (option) {
                    return option.label;
                });
            var total = $('.metaTubeJavDbReplacementOption').length;
            var selectAll = $('#chkJavDbReplacementSelectAll');

            $('#javDbReplacementFilterSummary').text(
                selectedLabels.length ? selectedLabels.join("、") : "未选择其他元数据");
            $('#javDbReplacementFilterCount').text("已选择 " + selected.length + " 个");
            selectAll.prop("checked", total > 0 && selected.length === total);
            selectAll.prop("indeterminate", selected.length > 0 && selected.length < total);
        }

        function renderJavDbReplacementFilter(config) {
            config = config || {};
            var options = $('#javDbReplacementFilterOptions');
            if (!options.length) {
                return;
            }
            var selectedOptions = MetaTubeJavDbReplacementOptions.filter(function (option) {
                return config[option.configKey] === true;
            });

            options.empty();

            var selectAllLabel = document.createElement("label");
            selectAllLabel.className =
                "metaTubeProviderFilterOption metaTubeProviderSelectAll emby-checkbox-label";

            var selectAll = document.createElement("input", { is: "emby-checkbox" });
            selectAll.id = "chkJavDbReplacementSelectAll";
            selectAll.type = "checkbox";
            selectAllLabel.appendChild(selectAll);

            var selectAllText = document.createElement("span");
            selectAllText.textContent = "全选";
            selectAllLabel.appendChild(selectAllText);
            options[0].appendChild(selectAllLabel);

            MetaTubeJavDbReplacementOptions.forEach(function (option) {
                addJavDbReplacementOption(options[0], option);
            });

            var clearButton = document.createElement("button");
            clearButton.id = "javDbReplacementFilterClear";
            clearButton.className = "metaTubeMetadataDropdownClear";
            clearButton.type = "button";
            clearButton.textContent = "不选择";
            options[0].appendChild(clearButton);

            selectedOptions.forEach(function (selectedOption) {
                $('.metaTubeJavDbReplacementOption').filter(function () {
                    return this.value === selectedOption.value;
                }).prop("checked", true);
            });

            options.off(".metaTubeJavDbReplacementFilter")
                .on("change.metaTubeJavDbReplacementFilter", ".metaTubeJavDbReplacementOption",
                    function () {
                        updateJavDbReplacementFilterState();
                    });
            $('#chkJavDbReplacementSelectAll').off(".metaTubeJavDbReplacementFilter")
                .on("change.metaTubeJavDbReplacementFilter", function () {
                    $('.metaTubeJavDbReplacementOption').prop("checked", this.checked);
                    updateJavDbReplacementFilterState();
                });
            $('#javDbReplacementFilterClear').off(".metaTubeJavDbReplacementFilter")
                .on("click.metaTubeJavDbReplacementFilter", function () {
                    $('.metaTubeJavDbReplacementOption').prop("checked", false);
                    updateJavDbReplacementFilterState();
                });

            updateJavDbReplacementFilterState();
        }

        $(document).off(".metaTubeJavDbReplacementFilter")
            .on("click.metaTubeJavDbReplacementFilter", function (event) {
                var filter = document.getElementById("javDbReplacementFilter");
                if (filter && filter.open && !filter.contains(event.target)) {
                    filter.open = false;
                }
            })
            .on("keydown.metaTubeJavDbReplacementFilter", function (event) {
                var filter = document.getElementById("javDbReplacementFilter");
                if (filter && filter.open && event.key === "Escape") {
                    filter.open = false;
                    filter.querySelector("summary").focus();
                }
            });

        $(document).on('change', '.selectTranslationMode', function (_) {
            if (this.value === "Disabled") {
                $('.selectTranslationModeEnabled').css('display', 'none');
            } else {
                $('.selectTranslationModeEnabled').css('display', 'inherit');
            }
        });

        $(document).on('change', '.selectTranslationEngine', function (_) {
            if (this.value === "Baidu") {
                $('.selectTranslationEngineBaidu').css('display', 'inherit');
                $('.selectTranslationEngineGoogle').css('display', 'none');
                $('.selectTranslationEngineDeepL').css('display', 'none');
                $('.selectTranslationEngineOpenAi').css('display', 'none');
            } else if (this.value === "Google") {
                $('.selectTranslationEngineBaidu').css('display', 'none');
                $('.selectTranslationEngineGoogle').css('display', 'inherit');
                $('.selectTranslationEngineDeepL').css('display', 'none');
                $('.selectTranslationEngineOpenAi').css('display', 'none');
            } else if (this.value === "GoogleFree") {
                $('.selectTranslationEngineBaidu').css('display', 'none');
                $('.selectTranslationEngineGoogle').css('display', 'none');
                $('.selectTranslationEngineDeepL').css('display', 'none');
                $('.selectTranslationEngineOpenAi').css('display', 'none');
            } else if (this.value === "DeepL") {
                $('.selectTranslationEngineBaidu').css('display', 'none');
                $('.selectTranslationEngineGoogle').css('display', 'none');
                $('.selectTranslationEngineDeepL').css('display', 'inherit');
                $('.selectTranslationEngineOpenAi').css('display', 'none');
            } else if (this.value === "OpenAi") {
                $('.selectTranslationEngineBaidu').css('display', 'none');
                $('.selectTranslationEngineGoogle').css('display', 'none');
                $('.selectTranslationEngineDeepL').css('display', 'none');
                $('.selectTranslationEngineOpenAi').css('display', 'inherit');
            } else {
                $('.selectTranslationEngineBaidu').css('display', 'none');
                $('.selectTranslationEngineGoogle').css('display', 'none');
                $('.selectTranslationEngineDeepL').css('display', 'none');
                $('.selectTranslationEngineOpenAi').css('display', 'none');
            }
        });


        window.metaTubeInitPage = function (page) {
            Dashboard.showLoadingMsg();
            var savedTab = "service";
            try {
                savedTab = localStorage.getItem("metatube.tab") || "service";
            } catch (e) {
            }
            activateMetaTubeTab(page, savedTab);
            ApiClient.getPluginConfiguration(MetaTubePluginConfig.pluginUniqueId).then(function (config) {
                $('#txtServer', page).val(config.Server).change();
                $('#txtToken', page).val(config.Token).change();
                $('#txtFlareSolverrEndpoint', page).val(config.FlareSolverrEndpoint).change();
                metaTubeSetChecked(page, '#chkEnableCollections', config.EnableCollections);
                metaTubeSetChecked(page, '#chkEnableBasicMetadataOnly', config.EnableBasicMetadataOnly);
                renderGenreMergeProviders(config.GenreMergeProviders || '');
                var useTaxonomyGenres = config.UseTaxonomyGenres === true;
                page.querySelector('#chkGenreFromTaxonomy').checked = useTaxonomyGenres;
                
                renderJavDbReplacementFilter(config);
                $('#txtJavDbMetadataSuccessCount', page).text(config.JavDbMetadataSuccessCount);
                $('#txtJavDbMetadataFailureCount', page).text(config.JavDbMetadataFailureCount);
                $('#txtJavDbMetadataFailureTasks', page)
                    .val(config.JavDbMetadataFailureTaskText || '')
                    .attr('data-initial-value', config.JavDbMetadataFailureTaskText || '');
                $('#txtJavDbMetadataLastRun', page).text(config.JavDbMetadataLastRun);
                $('#txtJavDbMetadataLastMode', page).text(config.JavDbMetadataLastMode);
                page.querySelector('#chkEnableBadges').checked = config.EnableBadges;
                $('#txtBadgeUrl', page).val(config.BadgeUrl).change();
                $('#txtPrimaryImageRatio', page).val(config.PrimaryImageRatio).change();
                $('#txtDefaultImageQuality', page).val(config.DefaultImageQuality).change();
                config.EnableMovieProviderFilter = true;
                renderMovieProviderFilter(config.RawMovieProviderFilter);
                loadRemoteMovieProviders(config).then(function (remoteProviders) {
                    if (!remoteProviders.length || !$.contains(document.documentElement, page)) {
                        return;
                    }

                    renderMovieProviderFilter(getSelectedMovieProviders().join(","), remoteProviders);
                    renderGenreMergeProviders(getSelectedGenreMergeProviders().join(","), remoteProviders);
                });
                metaTubeSetChecked(page, '#chkEnableLibraryProviderFilter', config.EnableLibraryProviderFilter);
                $('#txtLibraryProviderFilterRules', page).val(config.LibraryProviderFilterRules).change();
                metaTubeSetChecked(page, '#chkEnableJavDbMetadataEventQueue', config.EnableJavDbMetadataEventQueue);
                $('#txtJavDbBackupDomains', page).val(config.JavDbBackupDomains).change();
                $('#txtJavDbAuthorization', page).val(normalizeJavDbAuthorization(config.JavDbAuthorization)).change();
                page.querySelector('#chkEnableTemplate').checked = config.EnableTemplate;
                $('#txtNameTemplate', page).val(config.NameTemplate).change();
                $('#txtTaglineTemplate', page).val(config.TaglineTemplate).change();
                $('#selectTranslationMode', page).val(config.TranslationMode).change();
                $('#selectTranslationEngine', page).val(config.TranslationEngine).change();
                $('#txtBaiduAppId', page).val(config.BaiduAppId).change();
                $('#txtBaiduAppKey', page).val(config.BaiduAppKey).change();
                $('#txtGoogleApiKey', page).val(config.GoogleApiKey).change();
                $('#txtGoogleApiUrl', page).val(config.GoogleApiUrl).change();
                $('#txtDeepLApiKey', page).val(config.DeepLApiKey).change();
                $('#txtDeepLApiUrl', page).val(config.DeepLApiUrl).change();
                $('#txtOpenAiApiKey', page).val(config.OpenAiApiKey).change();
                $('#txtOpenAiApiUrl', page).val(config.OpenAiApiUrl).change();
                $('#txtOpenAiModel', page).val(config.OpenAiModel).change();
                $('#txtOpenAiPrompt', page).val(config.OpenAiPrompt).change();
                page.querySelector('#chkEnableTitleSubstitution').checked = config.EnableTitleSubstitution;
                $('#txtTitleRawSubstitutionTable', page).val(config.TitleRawSubstitutionTable).change();
                page.querySelector('#chkEnableActorSubstitution').checked = config.EnableActorSubstitution;
                $('#txtActorRawSubstitutionTable', page).val(config.ActorRawSubstitutionTable).change();
                page.querySelector('#chkEnableGenreSubstitution').checked = config.EnableGenreSubstitution;
                $('#txtGenreRawSubstitutionTable', page).val(config.GenreRawSubstitutionTable).change();
                Dashboard.hideLoadingMsg();
                loadGenreSection(page);
                loadAboutInfo(page);
            });
        };

        function activateMetaTubeTab(page, tab) {
            if (!page) {
                return;
            }
            var tabs = page.querySelectorAll(".metaTubeDockTab");
            if (!tabs.length) {
                return;
            }
            var exists = false;
            Array.prototype.forEach.call(tabs, function (btn) {
                if (btn.getAttribute("data-tab") === tab) {
                    exists = true;
                }
            });
            if (!exists) {
                tab = "service";
            }
            Array.prototype.forEach.call(tabs, function (btn) {
                btn.classList.toggle("isActive", btn.getAttribute("data-tab") === tab);
            });
            Array.prototype.forEach.call(page.querySelectorAll(".metaTubeTabPanel"), function (panel) {
                panel.classList.toggle("isActive", panel.getAttribute("data-tab") === tab);
            });
            try {
                localStorage.setItem("metatube.tab", tab);
            } catch (e) {
            }
        }

        $(document).on("click", ".metaTubeDockTab", function () {
            activateMetaTubeTab($(this).closest('.MetaTubeConfigurationPage')[0], $(this).attr("data-tab"));
        });

        var MetaTubeGenreCategoryLabels = {
            appearance: "外观",
            position: "体位",
            role: "角色",
            story: "剧情",
            scene: "场景",
            relationship: "关系",
            meta: "元数据"
        };

        var MetaTubeGenreCategoryColors = {
            appearance: "#e5a3c8",
            position: "#f0b27a",
            role: "#9ecb8f",
            story: "#9db7e8",
            scene: "#7ecfc0",
            relationship: "#c3a6e0",
            meta: "#b9b9b9"
        };

        var MetaTubeGenreState = { tags: [], customTags: [], unmapped: [], decisions: [], loaded: false };

        function metaTubeGenreFavorites() {
            try {
                return JSON.parse(localStorage.getItem("metatube.genre.favorites") || "{}") || {};
            } catch (e) {
                return {};
            }
        }

        function metaTubeGenreRequest(page, method, path, body) {
            var server = ($('#txtServer', page).val() || "").trim().replace(/\/+$/, "");
            if (server && !/^https?:\/\//i.test(server)) {
                server = "http://" + server;
            }
            var token = ($('#txtToken', page).val() || "").trim();
            if (!server || typeof fetch !== "function") {
                return Promise.reject(new Error("未配置 MetaTube 服务端"));
            }
            var headers = { Accept: "application/json" };
            if (token) {
                headers.Authorization = "Bearer " + token;
            }
            if (body) {
                headers["Content-Type"] = "application/json";
            }
            return fetch(server + path, {
                method: method,
                headers: headers,
                body: body ? JSON.stringify(body) : undefined
            }).then(function (response) {
                if (!response.ok) {
                    throw new Error("HTTP " + response.status);
                }
                return response.json();
            }).then(function (payload) {
                return payload && payload.data !== undefined ? payload.data : payload;
            });
        }

        function metaTubeGenreFirstChar(name) {
            return "内置流派";
        }

        function metaTubeGenreSortCompare(a, b) {
            function rank(name) {
                var ch = (name || "").charAt(0);
                if (ch >= "0" && ch <= "9") {
                    return 0;
                }
                if (ch.charCodeAt(0) < 128) {
                    return 1;
                }
                return 2;
            }
            return (rank(a) - rank(b)) || a.localeCompare(b, "zh-Hans-CN");
        }

        function metaTubeGenreGroupOrder(key) {
            if (key === "数字") {
                return 0;
            }
            if (key === "流派") {
                return 1;
            }
            return 2;
        }

        function metaTubeGenreEscape(value) {
            return $('<div>').text(value == null ? "" : String(value)).html();
        }

        function renderGenreSection(page) {
            var list = $('#genreList', page);
            var favorites = metaTubeGenreFavorites();
            var query = ($('#txtGenreSearch', page).val() || "").trim().toLowerCase();
            var category = $('#selectGenreCategory', page).val() || "all";
            var sort = $('#selectGenreSort', page).val() || "name";

            var categorySelect = $('#selectGenreCategory', page);
            if (categorySelect.find('option').length === 0) {
                var categoryCounts = {};
                MetaTubeGenreState.tags.forEach(function (tag) {
                    categoryCounts[tag.category] = (categoryCounts[tag.category] || 0) + 1;
                });
                var options = ['<option value="all">全部类型</option>'];
                Object.keys(MetaTubeGenreCategoryLabels).forEach(function (key) {
                    if (categoryCounts[key]) {
                        options.push('<option value="' + key + '">' +
                            MetaTubeGenreCategoryLabels[key] + ' (' + categoryCounts[key] + ')</option>');
                    }
                });
                categorySelect.html(options.join(""));
                categorySelect.val("all");
            }

            var tags = MetaTubeGenreState.tags.filter(function (tag) {
                if (category !== "all" && tag.category !== category) {
                    return false;
                }
                return !query || tag.name.toLowerCase().indexOf(query) !== -1;
            });

            tags.sort(function (a, b) {
                if (sort === "count") {
                    return (b.count - a.count) || metaTubeGenreSortCompare(a.name, b.name);
                }
                return metaTubeGenreSortCompare(a.name, b.name);
            });

            var groups = {};
            tags.forEach(function (tag) {
                var key = metaTubeGenreFirstChar(tag.name);
                (groups[key] = groups[key] || []).push(tag);
            });

            var html = [];
            Object.keys(groups).sort(function (a, b) {
                return (metaTubeGenreGroupOrder(a) - metaTubeGenreGroupOrder(b)) || a.localeCompare(b);
            }).forEach(function (key) {
                html.push('<div class="metaTubeGenreGroupTitle">' + metaTubeGenreEscape(key) +
                    ' <span class="metaTubeGenreCount">' + groups[key].length + '</span></div>');
                html.push('<div class="metaTubeGenreList">');
                groups[key].forEach(function (tag) {
                    var favorite = favorites[tag.name] === true;
                    var color = MetaTubeGenreCategoryColors[tag.category] || "#b9b9b9";
                    var label = MetaTubeGenreCategoryLabels[tag.category] || tag.category;
                    html.push('<div class="metaTubeGenreRow" title="' + metaTubeGenreEscape(label) + '">' +
                        '<span class="metaTubeGenreDot" style="background:' + color + '"></span>' +
                        '<span class="metaTubeGenreName">' + metaTubeGenreEscape(tag.name) + '</span>' +
                        '<span class="metaTubeGenreCount">' + tag.count + '</span>' +
                        '<button class="metaTubeGenreStar' + (favorite ? ' isFavorite' : '') +
                        '" type="button" data-tag="' + metaTubeGenreEscape(tag.name) + '">' +
                        (favorite ? '★' : '☆') + '</button>' +
                        '</div>');
                });
                html.push('</div>');
            });
            if (!html.length) {
                html.push('<div class="fieldDescription">没有匹配的标签</div>');
            }
            list.html(html.join(""));

            var used = MetaTubeGenreState.tags.filter(function (tag) { return tag.count > 0; }).length;
            $('#genreSummary', page).text(used + " 个使用中 / " + MetaTubeGenreState.tags.length + " 个标签");

            var custom = (MetaTubeGenreState.customTags || []).slice().sort(function (a, b) {
                return metaTubeGenreSortCompare(a.name, b.name);
            });
            var customHtml = custom.map(function (tag) {
                return '<div class="metaTubeGenreRow">' +
                    '<span class="metaTubeGenreName">' + metaTubeGenreEscape(tag.name) + '</span>' +
                    '<span class="metaTubeGenreCount">' + tag.count + '</span>' +
                    '<button class="metaTubeGenreDeleteCustom" type="button" title="删除自定义标签" data-tag="' +
                    metaTubeGenreEscape(tag.name) + '">🗑</button>' +
                    '</div>';
            });
            $('#genreCustomList', page).html(customHtml.length
                ? '<div class="metaTubeGenreList">' + customHtml.join("") + '</div>'
                : '<div class="fieldDescription">暂无自定义流派</div>');

            var unmappedHtml = [];
            (MetaTubeGenreState.unmapped || []).forEach(function (item) {
                var options = ['<option value="">（选择规范标签）</option>',
                    '<option value="__custom__">自定义</option>'];
                MetaTubeGenreState.tags.forEach(function (tag) {
                    options.push('<option value="' + metaTubeGenreEscape(tag.name) + '">' +
                        metaTubeGenreEscape(tag.name) + '</option>');
                });
                unmappedHtml.push('<div class="metaTubeGenreUnmappedRow" data-source="' +
                    metaTubeGenreEscape(item.raw_genre) + '">' +
                    '<span class="metaTubeGenreName">' + metaTubeGenreEscape(item.raw_genre) + '</span>' +
                    '<span class="metaTubeGenreCount">×' + item.count + '</span>' +
                    '<select class="metaTubeGenreDecisionTag" is="emby-select">' + options.join("") + '</select>' +
                    '<input class="metaTubeGenreCustomTag" is="emby-input" type="text" placeholder="输入自定义标签" style="display:none"/>' +
                    '<button class="raised button-submit metaTubeGenreDecide" type="button">合并</button>' +
                    '<button class="raised button-submit metaTubeGenreExclude" type="button">抛弃</button>' +
                    '</div>');
            });
            if (!unmappedHtml.length) {
                unmappedHtml.push('<div class="fieldDescription">暂无未收录流派</div>');
            }
            $('#genreUnmappedList', page).html(unmappedHtml.join(""));

            var decisionsHtml = [];
            (MetaTubeGenreState.decisions || []).forEach(function (item) {
                decisionsHtml.push('<div class="metaTubeGenreUnmappedRow" data-source="' +
                    metaTubeGenreEscape(item.raw_genre) + '">' +
                    '<span class="metaTubeGenreName">' + metaTubeGenreEscape(item.raw_genre) + ' → ' +
                    (item.tag ? metaTubeGenreEscape(item.tag) : '抛弃') + '</span>' +
                    '<button class="raised button-submit metaTubeGenreUndo" type="button">撤销</button>' +
                    '</div>');
            });
            $('#genreDecisionsList', page).html(decisionsHtml.length
                ? '<div class="metaTubeGenreGroupTitle">已决定</div>' + decisionsHtml.join("")
                : "");
        }

        function loadAboutInfo(page) {
            try {
                if (window.ApiClient && ApiClient.accessToken) {
                    var token = ApiClient.accessToken();
                    var url = ApiClient.getUrl ? ApiClient.getUrl("Plugins") : "/emby/Plugins";
                    fetch(url, { headers: token ? { "X-Emby-Token": token } : {} })
                        .then(function (r) { return r.ok ? r.json() : null; })
                        .then(function (list) {
                            if (!list) { return; }
                            var plugin = (list || []).filter(function (p) { return p && p.Name === "MetaTube"; })[0];
                            if (plugin && plugin.Version) {
                                $("#txtPluginVersion", page).text(plugin.Version);
                            }
                        })
                        .catch(function () {});
                }
            } catch (e) {
            }
            try {
                var server = ($('#txtServer', page).val() || "").trim().replace(/\/+$/, "");
                if (server && !/^https?:\/\//i.test(server)) {
                    server = "http://" + server;
                }
                if (server) {
                    fetch(server + "/")
                        .then(function (r) { return r.ok ? r.json() : null; })
                        .then(function (payload) {
                            var data = payload && payload.data !== undefined ? payload.data : payload;
                            if (data && data.version) {
                                $("#txtServerVersion", page).text(data.version);
                            }
                        })
                        .catch(function () {});
                }
            } catch (e) {
            }
        }

        function loadGenreSection(page) {
            return metaTubeGenreRequest(page, "GET", "/v1/genres").then(function (data) {
                MetaTubeGenreState.tags = data.tags || [];
                MetaTubeGenreState.customTags = data.custom_tags || [];
                MetaTubeGenreState.unmapped = data.unmapped || [];
                MetaTubeGenreState.decisions = data.decisions || [];
                MetaTubeGenreState.loaded = true;
                renderGenreSection(page);
            }).catch(function (error) {
                $('#genreList', page).html('<div class="fieldDescription">无法加载流派词表：' +
                    metaTubeGenreEscape(error.message || String(error)) + '</div>');
                $('#genreUnmappedList', page).html("");
                $('#genreDecisionsList', page).html("");
                $('#genreCustomList', page).html("");
            });
        }

        $(document).on("input change", "#txtGenreSearch", function () {
            renderGenreSection($(this).closest('.MetaTubeConfigurationPage')[0]);
        }).on("change", "#selectGenreCategory, #selectGenreSort", function () {
            renderGenreSection($(this).closest('.MetaTubeConfigurationPage')[0]);
        });

        $(document).on("click", ".metaTubeGenreStar", function () {
            var favorites = metaTubeGenreFavorites();
            var tag = $(this).attr("data-tag");
            if (favorites[tag]) {
                delete favorites[tag];
            } else {
                favorites[tag] = true;
            }
            localStorage.setItem("metatube.genre.favorites", JSON.stringify(favorites));
            renderGenreSection($(this).closest('.MetaTubeConfigurationPage')[0]);
        });

        $(document).on("change", ".metaTubeGenreDecisionTag", function () {
            var row = $(this).closest('.metaTubeGenreUnmappedRow');
            var isCustom = $(this).val() === "__custom__";
            row.find(".metaTubeGenreCustomTag").toggle(isCustom);
            if (isCustom) {
                row.find(".metaTubeGenreCustomTag").trigger("focus");
            }
        });

        $(document).on("click", ".metaTubeGenreDecide", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            var row = $(this).closest('.metaTubeGenreUnmappedRow');
            var selected = row.find(".metaTubeGenreDecisionTag").val();
            var tag = selected;
            if (selected === "__custom__") {
                tag = ($.trim(row.find(".metaTubeGenreCustomTag").val()) || "");
                if (!tag) {
                    row.find(".metaTubeGenreCustomTag").trigger("focus");
                    return;
                }
            }
            if (!tag) {
                return;
            }
            metaTubeGenreRequest(page, "PUT", "/v1/genres/decisions",
                { source: row.attr("data-source"), tag: tag })
                .then(function () { return loadGenreSection(page); });
        });

        $(document).on("click", ".metaTubeGenreDeleteCustom", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            var name = $(this).attr("data-tag");
            var sources = (MetaTubeGenreState.decisions || []).filter(function (item) {
                return item.tag === name;
            });
            var chain = Promise.resolve();
            sources.forEach(function (item) {
                chain = chain.then(function () {
                    return metaTubeGenreRequest(page, "DELETE",
                        "/v1/genres/decisions?source=" + encodeURIComponent(item.source_genre));
                });
            });
            chain.then(function () { return loadGenreSection(page); });
        });

        $(document).on("click", ".metaTubeGenreExclude", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            var row = $(this).closest('.metaTubeGenreUnmappedRow');
            metaTubeGenreRequest(page, "PUT", "/v1/genres/decisions",
                { source: row.attr("data-source"), tag: "" })
                .then(function () { return loadGenreSection(page); });
        });

        $(document).on("click", ".metaTubeGenreUndo", function () {
            var page = $(this).closest('.MetaTubeConfigurationPage')[0];
            var row = $(this).closest('.metaTubeGenreUnmappedRow');
            metaTubeGenreRequest(page, "DELETE",
                "/v1/genres/decisions?source=" + encodeURIComponent(row.attr("data-source")))
                .then(function () { return loadGenreSection(page); });
        });

        $(document).on('submit', '.MetaTubeConfigurationForm', function () {

            Dashboard.showLoadingMsg();
            var form = this;
            ApiClient.getPluginConfiguration(MetaTubePluginConfig.pluginUniqueId).then(function (config) {
                var serverValue = ($('#txtServer', form).val() || "").trim();
                if (serverValue && !/^https?:\/\//i.test(serverValue)) {
                    serverValue = "http://" + serverValue;
                }
                config.Server = serverValue;
                config.Token = $('#txtToken', form).val();
                config.FlareSolverrEndpoint = $('#txtFlareSolverrEndpoint', form).val();
                if ($('#chkEnableCollections', form).length) {
                    config.EnableCollections = $('#chkEnableCollections', form).prop('checked');
                }
                if ($('#chkEnableBasicMetadataOnly', form).length) {
                    config.EnableBasicMetadataOnly = $('#chkEnableBasicMetadataOnly', form).prop('checked');
                }
                var selectedJavDbReplacementFields = getSelectedJavDbReplacementFields();
                var useTaxonomyGenres = $('#chkGenreFromTaxonomy', form).prop('checked');
                config.UseTaxonomyGenres = useTaxonomyGenres;
                config.ReplaceJavDbGenres = !useTaxonomyGenres;
                config.GenreMergeProviders = getSelectedGenreMergeProviders().join(",");
                config.ReplaceJavDbTags = selectedJavDbReplacementFields.indexOf("tags") !== -1;
                config.ReplaceJavDbStudios = selectedJavDbReplacementFields.indexOf("studios") !== -1;
                config.ReplaceJavDbRating = selectedJavDbReplacementFields.indexOf("rating") !== -1;
                var failureTaskEditor = $('#txtJavDbMetadataFailureTasks', form);
                var failureTaskText = failureTaskEditor.val() || '';
                var initialFailureTaskText = failureTaskEditor.attr('data-initial-value') || '';
                config.JavDbMetadataFailureEditor = failureTaskText;
                config.JavDbMetadataFailureEditorDirty =
                    config.JavDbMetadataFailureEditorDirty || failureTaskText !== initialFailureTaskText;
                config.EnableBadges = $('#chkEnableBadges', form).prop('checked');
                config.BadgeUrl = $('#txtBadgeUrl', form).val();
                config.PrimaryImageRatio = $('#txtPrimaryImageRatio', form).val();
                config.DefaultImageQuality = $('#txtDefaultImageQuality', form).val();
                config.EnableMovieProviderFilter = true;
                config.RawMovieProviderFilter = getSelectedMovieProviders().join(",");
                config.EnableLibraryProviderFilter = (($('#txtLibraryProviderFilterRules', form).val() || '').trim().length > 0);
                config.LibraryProviderFilterRules = $('#txtLibraryProviderFilterRules', form).val();
                if ($('#chkEnableJavDbMetadataEventQueue', form).length) {
                    config.EnableJavDbMetadataEventQueue = $('#chkEnableJavDbMetadataEventQueue', form).prop('checked');
                }
                config.JavDbApiUrl = 'https://jdforrepam.com/api';
                config.JavDbPrimaryDomain = 'https://javdb.com/';
                if ($('#txtJavDbBackupDomains', form).length) {
                    config.JavDbBackupDomains = $('#txtJavDbBackupDomains', form).val();
                }
                if ($('#txtJavDbAuthorization', form).length) {
                    config.JavDbAuthorization = normalizeJavDbAuthorization($('#txtJavDbAuthorization', form).val());
                }
                config.EnableTemplate = $('#chkEnableTemplate', form).prop('checked');
                config.NameTemplate = $('#txtNameTemplate', form).val();
                config.TaglineTemplate = $('#txtTaglineTemplate', form).val();
                config.TranslationMode = $('#selectTranslationMode', form).val();
                config.TranslationEngine = $('#selectTranslationEngine', form).val();
                config.BaiduAppId = $('#txtBaiduAppId', form).val();
                config.BaiduAppKey = $('#txtBaiduAppKey', form).val();
                config.GoogleApiKey = $('#txtGoogleApiKey', form).val();
                config.GoogleApiUrl = $('#txtGoogleApiUrl', form).val();
                config.DeepLApiKey = $('#txtDeepLApiKey', form).val();
                config.DeepLApiUrl = $('#txtDeepLApiUrl', form).val();
                config.OpenAiApiKey = $('#txtOpenAiApiKey', form).val();
                config.OpenAiApiUrl = $('#txtOpenAiApiUrl', form).val();
                config.OpenAiModel = $('#txtOpenAiModel', form).val();
                config.OpenAiPrompt = $('#txtOpenAiPrompt', form).val();
                config.EnableTitleSubstitution = $('#chkEnableTitleSubstitution', form).prop('checked');
                config.TitleRawSubstitutionTable = $('#txtTitleRawSubstitutionTable', form).val();
                config.EnableActorSubstitution = $('#chkEnableActorSubstitution', form).prop('checked');
                config.ActorRawSubstitutionTable = $('#txtActorRawSubstitutionTable', form).val();
                config.EnableGenreSubstitution = $('#chkEnableGenreSubstitution', form).prop('checked');
                config.GenreRawSubstitutionTable = $('#txtGenreRawSubstitutionTable', form).val();
                ApiClient.updatePluginConfiguration(MetaTubePluginConfig.pluginUniqueId, config).then(Dashboard.processPluginConfigurationUpdateResult);
            });
            // Disable default form submission
            return false;
        });
    }

    return function (view, params) {
        metaTubeSetup();
        if (window.metaTubeInitPage) {
            try {
                window.metaTubeInitPage(view);
            } catch (e) {
                if (window.console) {
                    console.error('MetaTube init failed', e);
                }
            }
        }
        this.onResume = function () {
            if (window.metaTubeInitPage) {
                window.metaTubeInitPage(view);
            }
        };
    };
});

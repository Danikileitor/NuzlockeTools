function parseJson(jsonString) {
    try {
        const parsed = JSON.parse(jsonString);
        return parsed;
    }
    catch {
        return { error: 'Failed to parse API response', code: 'PARSE_ERROR' };
    }
}
export function createPKHeXApiWrapper(rawApiOrExports) {
    const rawApi = 'LoadSave' in rawApiOrExports
        ? rawApiOrExports
        : rawApiOrExports?.PKHeX?.Api?.PKHeXApi;
    if (!rawApi) {
        throw new Error('Invalid API object provided to createPKHeXApiWrapper');
    }
    return {
        getSpeciesName: (speciesId) => parseJson(rawApi.GetSpeciesName(speciesId)),
        getAllSpecies: () => parseJson(rawApi.GetAllSpecies()),
        getMoveName: (moveId) => parseJson(rawApi.GetMoveName(moveId)),
        getAllMoves: () => parseJson(rawApi.GetAllMoves()),
        getAbilityName: (abilityId) => parseJson(rawApi.GetAbilityName(abilityId)),
        getAllAbilities: () => parseJson(rawApi.GetAllAbilities()),
        getItemName: (itemId) => parseJson(rawApi.GetItemName(itemId)),
        getAllItems: () => parseJson(rawApi.GetAllItems()),
        getNatureName: (natureId) => parseJson(rawApi.GetNatureName(natureId)),
        getAllNatures: () => parseJson(rawApi.GetAllNatures()),
        getTypeName: (typeId) => parseJson(rawApi.GetTypeName(typeId)),
        getAllTypes: () => parseJson(rawApi.GetAllTypes()),
        save: {
            load: (base64Data) => parseJson(rawApi.LoadSave(base64Data)),
            getInfo: (handle) => parseJson(rawApi.GetSaveInfo(handle)),
            export: (handle) => parseJson(rawApi.ExportSave(handle)),
            dispose: (handle) => parseJson(rawApi.DisposeSave(handle)),
            setTextSpeed: (handle, speed) => parseJson(rawApi.SetTextSpeed(handle, speed)),
            getTextSpeed: (handle) => parseJson(rawApi.GetTextSpeed(handle)),
            getSaveRevision: (handle) => parseJson(rawApi.GetSaveRevision(handle)),
            pokemon: {
                get: (handle, box, slot) => parseJson(rawApi.GetPokemon(handle, box, slot)),
                getAll: (handle) => parseJson(rawApi.GetAllPokemon(handle)),
                getParty: (handle) => parseJson(rawApi.GetParty(handle)),
                getPartySlot: (handle, slot) => parseJson(rawApi.GetPartySlot(handle, slot)),
                modify: (handle, box, slot, modifications) => parseJson(rawApi.ModifyPokemon(handle, box, slot, JSON.stringify(modifications))),
                set: (handle, box, slot, base64PkmData) => parseJson(rawApi.SetPokemon(handle, box, slot, base64PkmData)),
                delete: (handle, box, slot) => parseJson(rawApi.DeletePokemon(handle, box, slot)),
                move: (handle, fromBox, fromSlot, toBox, toSlot) => parseJson(rawApi.MovePokemon(handle, fromBox, fromSlot, toBox, toSlot)),
                generatePID: (handle, box, slot, nature, shiny) => parseJson(rawApi.GeneratePID(handle, box, slot, nature, shiny)),
                setPID: (handle, box, slot, pid) => parseJson(rawApi.SetPID(handle, box, slot, pid)),
                setShiny: (handle, box, slot, shinyType) => parseJson(rawApi.SetShiny(handle, box, slot, shinyType)),
                getPIDInfo: (handle, box, slot) => parseJson(rawApi.GetPIDInfo(handle, box, slot)),
                checkLegality: (handle, box, slot) => parseJson(rawApi.CheckLegality(handle, box, slot)),
                legalize: (handle, box, slot) => parseJson(rawApi.LegalizePokemon(handle, box, slot)),
                exportShowdown: (handle, box, slot) => parseJson(rawApi.ExportShowdown(handle, box, slot)),
                importShowdown: (handle, box, slot, showdownText) => parseJson(rawApi.ImportShowdown(handle, box, slot, showdownText)),
                getRibbons: (handle, box, slot) => parseJson(rawApi.GetRibbons(handle, box, slot)),
                getRibbonCount: (handle, box, slot) => parseJson(rawApi.GetRibbonCount(handle, box, slot)),
                setRibbon: (handle, box, slot, ribbonName, value) => parseJson(rawApi.SetRibbon(handle, box, slot, ribbonName, value)),
                getContestStats: (handle, box, slot) => parseJson(rawApi.GetContestStats(handle, box, slot)),
                setContestStat: (handle, box, slot, statName, value) => parseJson(rawApi.SetContestStat(handle, box, slot, statName, value)),
                // Friendship operations
                getFriendship: (handle, box, slot) => parseJson(rawApi.GetFriendship(handle, box, slot)),
                setFriendship: (handle, box, slot, friendship) => parseJson(rawApi.SetFriendship(handle, box, slot, friendship)),
                setOriginalTrainerFriendship: (handle, box, slot, friendship) => parseJson(rawApi.SetOriginalTrainerFriendship(handle, box, slot, friendship)),
                setHandlingTrainerFriendship: (handle, box, slot, friendship) => parseJson(rawApi.SetHandlingTrainerFriendship(handle, box, slot, friendship)),
                setAffection: (handle, box, slot, affection) => parseJson(rawApi.SetAffection(handle, box, slot, affection)),
                setFullness: (handle, box, slot, fullness) => parseJson(rawApi.SetFullness(handle, box, slot, fullness)),
                setEnjoyment: (handle, box, slot, enjoyment) => parseJson(rawApi.SetEnjoyment(handle, box, slot, enjoyment)),
                maximizeFriendship: (handle, box, slot) => parseJson(rawApi.MaximizeFriendship(handle, box, slot)),
                // Memory operations
                getMemories: (handle, box, slot) => parseJson(rawApi.GetMemories(handle, box, slot)),
                setOriginalTrainerMemory: (handle, box, slot, memoryId, intensity, feeling, variable) => parseJson(rawApi.SetOriginalTrainerMemory(handle, box, slot, memoryId, intensity, feeling, variable)),
                setHandlingTrainerMemory: (handle, box, slot, memoryId, intensity, feeling, variable) => parseJson(rawApi.SetHandlingTrainerMemory(handle, box, slot, memoryId, intensity, feeling, variable)),
                clearMemories: (handle, box, slot) => parseJson(rawApi.ClearMemories(handle, box, slot)),
                // Form operations
                getForm: (handle, box, slot) => parseJson(rawApi.GetForm(handle, box, slot)),
                setForm: (handle, box, slot, form) => parseJson(rawApi.SetForm(handle, box, slot, form)),
                setFormArgument: (handle, box, slot, formArgument) => parseJson(rawApi.SetFormArgument(handle, box, slot, formArgument)),
                changeSpeciesAndForm: (handle, box, slot, species, form) => parseJson(rawApi.ChangeSpeciesAndForm(handle, box, slot, species, form)),
                // Tera Type operations
                getTeraType: (handle, box, slot) => parseJson(rawApi.GetTeraType(handle, box, slot)),
                setTeraType: (handle, box, slot, teraType) => parseJson(rawApi.SetTeraType(handle, box, slot, teraType)),
                setTeraTypeOverride: (handle, box, slot, teraType) => parseJson(rawApi.SetTeraTypeOverride(handle, box, slot, teraType)),
                resetTeraType: (handle, box, slot) => parseJson(rawApi.ResetTeraType(handle, box, slot)),
            },
            trainer: {
                getInfo: (handle) => parseJson(rawApi.GetTrainerInfo(handle)),
                setInfo: (handle, trainerData) => parseJson(rawApi.SetTrainerInfo(handle, JSON.stringify(trainerData))),
                getCard: (handle) => parseJson(rawApi.GetTrainerCard(handle)),
                getAppearance: (handle) => parseJson(rawApi.GetTrainerAppearance(handle)),
                setAppearance: (handle, appearance) => parseJson(rawApi.SetTrainerAppearance(handle, JSON.stringify(appearance))),
                getRivalName: (handle) => parseJson(rawApi.GetRivalName(handle)),
                setRivalName: (handle, rivalName) => parseJson(rawApi.SetRivalName(handle, rivalName)),
                getBadges: (handle) => parseJson(rawApi.GetBadges(handle)),
                setBadge: (handle, badgeIndex, value) => parseJson(rawApi.SetBadge(handle, badgeIndex, value)),
                getPlayerAppearance9a: (handle) => parseJson(rawApi.GetPlayerAppearance9a(handle)),
                setPlayerAppearance9a: (handle, appearance) => parseJson(rawApi.SetPlayerAppearance9a(handle, JSON.stringify(appearance))),
                getStreetName: (handle) => parseJson(rawApi.GetStreetName(handle)),
                setStreetName: (handle, name) => parseJson(rawApi.SetStreetName(handle, name)),
            },
            boxes: {
                getNames: (handle) => parseJson(rawApi.GetBoxNames(handle)),
                getWallpapers: (handle) => parseJson(rawApi.GetBoxWallpapers(handle)),
                setWallpaper: (handle, box, wallpaperId) => parseJson(rawApi.SetBoxWallpaper(handle, box, wallpaperId)),
                getBattleBox: (handle) => parseJson(rawApi.GetBattleBox(handle)),
                setBattleBoxSlot: (handle, slot, base64PkmData) => parseJson(rawApi.SetBattleBoxSlot(handle, slot, base64PkmData)),
                getDaycare: (handle) => parseJson(rawApi.GetDaycare(handle)),
                // Batch operations
                batchCheckLegality: (handle, locations) => parseJson(rawApi.BatchCheckLegality(handle, JSON.stringify(locations))),
                batchModify: (handle, modifications) => parseJson(rawApi.BatchModify(handle, JSON.stringify(modifications))),
                clearBox: (handle, box) => parseJson(rawApi.ClearBox(handle, box)),
                clearAllBoxes: (handle) => parseJson(rawApi.ClearAllBoxes(handle)),
                sortBox: (handle, box, sortBy) => parseJson(rawApi.SortBox(handle, box, sortBy)),
                compactBox: (handle, box) => parseJson(rawApi.CompactBox(handle, box)),
                getBoxStats: (handle, box) => parseJson(rawApi.GetBoxStats(handle, box)),
            },
            items: {
                getPouches: (handle) => parseJson(rawApi.GetPouchItems(handle)),
                add: (handle, itemId, count, pouchIndex) => parseJson(rawApi.AddItemToPouch(handle, itemId, count, pouchIndex)),
                remove: (handle, itemId, count) => parseJson(rawApi.RemoveItemFromPouch(handle, itemId, count)),
            },
            pokedex: {
                get: (handle) => parseJson(rawApi.GetPokedex(handle)),
                setSeen: (handle, species, form) => parseJson(rawApi.SetPokedexSeen(handle, species, form)),
                setCaught: (handle, species, form) => parseJson(rawApi.SetPokedexCaught(handle, species, form)),
            },
            progress: {
                getBattlePoints: (handle) => parseJson(rawApi.GetBattlePoints(handle)),
                setBattlePoints: (handle, battlePoints) => parseJson(rawApi.SetBattlePoints(handle, battlePoints)),
                getCoins: (handle) => parseJson(rawApi.GetCoins(handle)),
                setCoins: (handle, coins) => parseJson(rawApi.SetCoins(handle, coins)),
                getRecords: (handle) => parseJson(rawApi.GetRecords(handle)),
                setRecord: (handle, recordIndex, value) => parseJson(rawApi.SetRecord(handle, recordIndex, value)),
                getEventFlag: (handle, flagIndex) => parseJson(rawApi.GetEventFlag(handle, flagIndex)),
                setEventFlag: (handle, flagIndex, value) => parseJson(rawApi.SetEventFlag(handle, flagIndex, value)),
                getEventConst: (handle, constIndex) => parseJson(rawApi.GetEventConst(handle, constIndex)),
                setEventConst: (handle, constIndex, value) => parseJson(rawApi.SetEventConst(handle, constIndex, value)),
                getBattleFacilityStats: (handle) => parseJson(rawApi.GetBattleFacilityStats(handle)),
                getHallOfFame: (handle) => parseJson(rawApi.GetHallOfFame(handle)),
                setHallOfFameEntry: (handle, index, team) => parseJson(rawApi.SetHallOfFameEntry(handle, index, JSON.stringify(team))),
                collectColorfulScrews: (handle) => parseJson(rawApi.CollectColorfulScrews(handle)),
                getColorfulScrewLocations: (handle, collected) => parseJson(rawApi.GetColorfulScrewLocations(handle, collected)),
                getInfiniteRoyalePoints: (handle) => parseJson(rawApi.GetInfiniteRoyalePoints(handle)),
                setInfiniteRoyalePoints: (handle, royalePoints, infinitePoints) => parseJson(rawApi.SetInfiniteRoyalePoints(handle, royalePoints, infinitePoints)),
                collectTechnicalMachines: (handle) => parseJson(rawApi.CollectTechnicalMachines(handle)),
                getHyperspaceSurveyPoints: (handle) => parseJson(rawApi.GetHyperspaceSurveyPoints(handle)),
                setHyperspaceSurveyPoints: (handle, points) => parseJson(rawApi.SetHyperspaceSurveyPoints(handle, points)),
            },
            time: {
                getSecondsPlayed: (handle) => parseJson(rawApi.GetSecondsPlayed(handle)),
                getSecondsToStart: (handle) => parseJson(rawApi.GetSecondsToStart(handle)),
                getSecondsToFame: (handle) => parseJson(rawApi.GetSecondsToFame(handle)),
                setGameTime: (handle, hours, minutes, seconds) => parseJson(rawApi.SetGameTime(handle, hours, minutes, seconds)),
                setSecondsToStart: (handle, seconds) => parseJson(rawApi.SetSecondsToStart(handle, seconds)),
                setSecondsToFame: (handle, seconds) => parseJson(rawApi.SetSecondsToFame(handle, seconds)),
            },
            mail: {
                getMailbox: (handle) => parseJson(rawApi.GetMailbox(handle)),
                getMessage: (handle, index) => parseJson(rawApi.GetMailMessage(handle, index)),
                setMessage: (handle, index, mail) => parseJson(rawApi.SetMailMessage(handle, index, JSON.stringify(mail))),
                delete: (handle, index) => parseJson(rawApi.DeleteMail(handle, index)),
            },
            mysteryGift: {
                getAll: (handle) => parseJson(rawApi.GetMysteryGifts(handle)),
                getCard: (handle, index) => parseJson(rawApi.GetMysteryGiftCard(handle, index)),
                setCard: (handle, index, card) => parseJson(rawApi.SetMysteryGiftCard(handle, index, JSON.stringify(card))),
                getFlags: (handle) => parseJson(rawApi.GetMysteryGiftFlags(handle)),
                delete: (handle, index) => parseJson(rawApi.DeleteMysteryGift(handle, index)),
            },
            features: {
                getSecretBase: (handle) => parseJson(rawApi.GetSecretBase(handle)),
                getEntralinkData: (handle) => parseJson(rawApi.GetEntralinkData(handle)),
                getPokePelago: (handle) => parseJson(rawApi.GetPokePelago(handle)),
                getFestivalPlaza: (handle) => parseJson(rawApi.GetFestivalPlaza(handle)),
                getPokeJobs: (handle) => parseJson(rawApi.GetPokeJobs(handle)),
                unlockFashionCategory: (handle, category) => parseJson(rawApi.UnlockFashionCategory(handle, category)),
                unlockAllFashion: (handle) => parseJson(rawApi.UnlockAllFashion(handle)),
                unlockAllHairMakeup: (handle) => parseJson(rawApi.UnlockAllHairMakeup(handle)),
                getDonuts: (handle) => parseJson(rawApi.GetDonuts(handle)),
                setAllDonutsShiny: (handle) => parseJson(rawApi.SetAllDonutsShiny(handle)),
                compressDonuts: (handle) => parseJson(rawApi.CompressDonuts(handle)),
            },
        },
        pkm: {
            getData: (base64PkmData, generation) => parseJson(rawApi.GetPKMData(base64PkmData, generation)),
            modify: (base64PkmData, generation, modifications) => parseJson(rawApi.ModifyPKMData(base64PkmData, generation, JSON.stringify(modifications))),
            checkLegality: (base64PkmData, generation) => parseJson(rawApi.CheckPKMLegality(base64PkmData, generation)),
            legalize: (base64PkmData, generation) => parseJson(rawApi.LegalizePKMData(base64PkmData, generation)),
            exportShowdown: (base64PkmData, generation) => parseJson(rawApi.ExportPKMShowdown(base64PkmData, generation)),
            calculateStats: (base64PkmData, generation) => parseJson(rawApi.CalculatePKMStats(base64PkmData, generation)),
            getRibbons: (base64PkmData, generation) => parseJson(rawApi.GetPKMRibbons(base64PkmData, generation)),
            setRibbon: (base64PkmData, generation, ribbonName, value) => parseJson(rawApi.SetPKMRibbon(base64PkmData, generation, ribbonName, value)),
            setShiny: (base64PkmData, generation, shinyType) => parseJson(rawApi.SetPKMShiny(base64PkmData, generation, shinyType)),
            getPIDInfo: (base64PkmData, generation) => parseJson(rawApi.GetPKMPIDInfo(base64PkmData, generation)),
            setPID: (base64PkmData, generation, pid) => parseJson(rawApi.SetPKMPID(base64PkmData, generation, pid)),
            rerollEncryptionConstant: (base64PkmData, generation) => parseJson(rawApi.RerollPKMEncryptionConstant(base64PkmData, generation)),
            getHiddenPower: (base64PkmData, generation) => parseJson(rawApi.GetPKMHiddenPower(base64PkmData, generation)),
            getCharacteristic: (base64PkmData, generation) => parseJson(rawApi.GetPKMCharacteristic(base64PkmData, generation)),
            convertFormat: (base64PkmData, fromGeneration, toGeneration) => parseJson(rawApi.ConvertPKMFormat(base64PkmData, fromGeneration, toGeneration)),
            getTeraType: (base64PkmData, generation) => parseJson(rawApi.GetPKMTeraType(base64PkmData, generation)),
        },
        gameData: {
            getMetLocations: (generation, gameVersion, eggLocations) => parseJson(rawApi.GetPKMMetLocations(generation, gameVersion, eggLocations)),
            getSpeciesForms: (species, generation) => parseJson(rawApi.GetSpeciesForms(species, generation)),
            getSpeciesEvolutions: (species, generation) => parseJson(rawApi.GetSpeciesEvolutions(species, generation)),
            getAvailableForms: (species, generation) => parseJson(rawApi.GetAvailableForms(species, generation)),
            getMemoryStrings: () => parseJson(rawApi.GetMemoryStrings()),
            getAllTeraTypes: () => parseJson(rawApi.GetAllTeraTypes()),
            getSpeciesCategory: (species) => parseJson(rawApi.GetSpeciesCategory(species)),
            isPrimalForm: (species, form) => parseJson(rawApi.IsPrimalForm(species, form)),
        },
        gen9a: {
            collectColorfulScrews: (handle) => {
                console.warn('gen9a.collectColorfulScrews is deprecated. Use save.progress.collectColorfulScrews instead.');
                return parseJson(rawApi.CollectColorfulScrews(handle));
            },
            getColorfulScrewLocations: (handle, collected) => {
                console.warn('gen9a.getColorfulScrewLocations is deprecated. Use save.progress.getColorfulScrewLocations instead.');
                return parseJson(rawApi.GetColorfulScrewLocations(handle, collected));
            },
            setTextSpeed: (handle, speed) => {
                console.warn('gen9a.setTextSpeed is deprecated. Use save.setTextSpeed instead.');
                return parseJson(rawApi.SetTextSpeed(handle, speed));
            },
            getTextSpeed: (handle) => {
                console.warn('gen9a.getTextSpeed is deprecated. Use save.getTextSpeed instead.');
                return parseJson(rawApi.GetTextSpeed(handle));
            },
            unlockFashionCategory: (handle, category) => {
                console.warn('gen9a.unlockFashionCategory is deprecated. Use save.features.unlockFashionCategory instead.');
                return parseJson(rawApi.UnlockFashionCategory(handle, category));
            },
            unlockAllFashion: (handle) => {
                console.warn('gen9a.unlockAllFashion is deprecated. Use save.features.unlockAllFashion instead.');
                return parseJson(rawApi.UnlockAllFashion(handle));
            },
            unlockAllHairMakeup: (handle) => {
                console.warn('gen9a.unlockAllHairMakeup is deprecated. Use save.features.unlockAllHairMakeup instead.');
                return parseJson(rawApi.UnlockAllHairMakeup(handle));
            },
            getInfiniteRoyalePoints: (handle) => {
                console.warn('gen9a.getInfiniteRoyalePoints is deprecated. Use save.progress.getInfiniteRoyalePoints instead.');
                return parseJson(rawApi.GetInfiniteRoyalePoints(handle));
            },
            setInfiniteRoyalePoints: (handle, royalePoints, infinitePoints) => {
                console.warn('gen9a.setInfiniteRoyalePoints is deprecated. Use save.progress.setInfiniteRoyalePoints instead.');
                return parseJson(rawApi.SetInfiniteRoyalePoints(handle, royalePoints, infinitePoints));
            },
        },
    };
}

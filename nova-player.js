
/* =================================
   NOVA PLAYER SYSTEM
================================= */

document.addEventListener("DOMContentLoaded", () => {

    const $ = id => document.getElementById(id);

    const defaults = {
        name: "NOVA_GUEST",
        avatar: "N",
        xp: 0,
        games: 0,
        bestReaction: null,
        achievements: []
    };

    let player;

    try {
        player = {
            ...defaults,
            ...JSON.parse(localStorage.getItem("novaPlayer"))
        };
    } catch {
        player = { ...defaults };
    }

    const save = () => {
        localStorage.setItem("novaPlayer", JSON.stringify(player));
    };

    function getLevel(xp) {
        return Math.floor(xp / 1000) + 1;
    }

    function getRank(level) {
        if (level >= 10) return "👑 LEGEND PLAYER";
        if (level >= 5) return "🔥 ELITE PLAYER";
        if (level >= 3) return "⚡ PRO PLAYER";
        return "◈ ROOKIE PLAYER";
    }

    function unlock(id) {
        if (!player.achievements.includes(id)) {
            player.achievements.push(id);
        }
    }

    function updateAchievements() {

        if (player.games >= 1) unlock("achievementFirst");

        if (
            player.bestReaction !== null &&
            player.bestReaction < 300
        ) unlock("achievementFast");

        if (getLevel(player.xp) >= 5) unlock("achievementPro");

        if (getLevel(player.xp) >= 10) unlock("achievementLegend");

        const achievementIds = [
            "achievementFirst",
            "achievementFast",
            "achievementPro",
            "achievementLegend"
        ];

        achievementIds.forEach(id => {
            const element = $(id);
            if (!element) return;

            const unlocked = player.achievements.includes(id);

            element.classList.toggle("unlocked", unlocked);
            element.classList.toggle("locked", !unlocked);

            element.querySelector("i").textContent =
                unlocked ? "✓ UNLOCKED" : "LOCKED";
        });

        $("playerAchievements").textContent =
            player.achievements.length;

        $("achievementCount").textContent =
            `${player.achievements.length} / 4 UNLOCKED`;
    }

    function render() {

        const level = getLevel(player.xp);
        const currentXP = player.xp % 1000;
        const percentage = currentXP / 10;

        $("playerName").textContent = player.name;
        $("playerAvatar").textContent = player.avatar;
        $("playerRank").textContent = getRank(level);

        $("playerLevel").textContent = `LVL ${String(level).padStart(2,"0")}`;
        $("playerXP").textContent = `${player.xp} XP`;
        $("playerTotalXP").textContent = player.xp;

        $("nextXP").textContent =
            `${1000 - currentXP} XP TO NEXT LEVEL`;

        $("xpProgress").style.width = percentage + "%";
        $("xpPercentage").textContent = percentage + "%";

        $("playerGames").textContent = player.games;

        $("playerReaction").textContent =
            player.bestReaction === null
                ? "---"
                : `${player.bestReaction} ms`;

        updateAchievements();
        save();
    }

    // EDIT PROFILE

    $("editPlayer").addEventListener("click", () => {
        $("editPlayerName").value = player.name;
        $("editPlayerAvatar").value = player.avatar;
        $("playerModal").classList.add("open");
    });

    $("closePlayerModal").addEventListener("click", () => {
        $("playerModal").classList.remove("open");
    });

    $("savePlayer").addEventListener("click", () => {

        const name = $("editPlayerName").value.trim();
        const avatar = $("editPlayerAvatar").value.trim();

        if (!name) {
            alert("Enter a valid player name!");
            return;
        }

        player.name = name;
        player.avatar = (avatar || name[0]).slice(0, 2).toUpperCase();

        render();

        $("playerModal").classList.remove("open");
    });

    // GAME REWARDS

    window.NOVA_PLAYER = {

        completeGame(reaction) {

            player.games++;

            const score = Number(reaction);

            if (
                Number.isFinite(score) &&
                score > 0 &&
                (
                    player.bestReaction === null ||
                    score < player.bestReaction
                )
            ) {
                player.bestReaction = score;
            }

            // 100 XP for completing a game
            player.xp += 100;

            // Bonus for fast reaction
            if (score > 0 && score < 300) {
                player.xp += 100;
            }

            render();
        }

    };

    render();

});

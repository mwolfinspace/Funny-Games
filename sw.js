// Generated service worker for the Fun Games hub.
const CACHE_NAME = "fun-games-20261210-caesar-drag-zone-snapshot";
const SHELL = [
  "./index.html",
  "./manifest.json",
  "./favicon.ico",
  "./icons/app-icon.svg",
  "./icons/app-icon-192.png",
  "./icons/app-icon-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/count_and_write.svg",
  "./icons/cube_projection_matching_game.svg",
  "./icons/lion_memory_match.svg",
  "./icons/lion_three_card_monte.svg",
  "./icons/hide_and_seek_chicks.svg",
  "./icons/find_the_thing.svg",
  "./icons/ice_skating.svg",
  "./icons/traffic_deduce.svg",
  "./icons/Pour_Water_Game.svg",
  "./icons/Nonogram.svg",
  "./icons/balance_scale_game.svg",
  "./icons/lion_cards_game_difference.svg",
  "./icons/lion_set_card_game.svg",
  "./icons/retro_color_math.svg",
  "./icons/gomoku.svg",
  "./icons/leaders_gambit.svg",
  "./icons/arkanoid.svg",
  "./icons/robot_cleaner.svg",
  "./icons/sudoku_ultimate.svg",
  "./icons/kakuro_ultimate.svg",
  "./icons/kenken.svg",
  "./icons/chess_ultimate.svg",
  "./icons/shikaku.svg",
  "./icons/laser_slitherlink.svg",
  "./icons/Honey_and_Flowers.svg",
  "./icons/spacewar.svg",
  "./icons/number_and_equation.svg",
  "./icons/fraction_race.svg",
  "./icons/Random_Cubes_Puzzle.svg",
  "./icons/Cuisenaire.svg",
  "./icons/angles.svg",
  "./icons/paper_folding_hole_punch_game.svg",
  "./icons/dot_grid_geometry_studio.svg",
  "./icons/pattern_ultimate.svg",
  "./icons/pattern_game.svg",
  "./icons/logic_game.svg",
  "./icons/image_equation_game.svg",
  "./icons/choochoo_monster_train.svg",
  "./icons/Battleship_Coordinate_Game.svg",
  "./icons/color_math_game.svg",
  "./icons/dog_tracking_game.svg",
  "./icons/balance_scale_shapes.svg",
  "./icons/tetris_pattern_game.svg",
  "./icons/switch_position_game.svg",
  "./icons/set_game_trainer.svg",
  "./icons/set_which_path.svg",
  "./icons/set_verification_game.svg",
  "./icons/set_complete_the_set.svg",
  "./icons/set_the_original.svg",
  "./icons/shapes_stacking.svg",
  "./icons/sun-moon-star-loop.svg",
  "./icons/worm-switch-game.svg",
  "./icons/WordGame-index.svg",
  "./icons/caesar_wheel_cipher_game.svg",
  "./icons/turning_grille_cipher_game.svg",
  "./icons/monsters_card_games.svg",
  "./icons/rescue_teammate.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            const isHub =
              url.pathname.endsWith("/") ||
              url.pathname.endsWith("/index.html");
            const cacheKey = isHub ? "./index.html" : request;
            caches.open(CACHE_NAME).then((cache) => cache.put(cacheKey, copy));
          }
          return response;
        })
        .catch(async () => {
          return (
            (await caches.match(request)) ||
            (await caches.match("./index.html")) ||
            Response.error()
          );
        }),
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    }),
  );
});

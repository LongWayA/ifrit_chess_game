// @ts-check
/** 
 * @copyright Copyright (c) 2026, AnBr75 and/or its affiliates. All rights reserved.
 * @author AnBr75
 * @name perf_tests.js
 * @version created 04.07m.2026
 *  Code review: Gemini 4 Hydrogen
*/

import {
      pt_searching_negamax, pt_ini_stack
} from "../chess_engine_0x88/search_negamax_0x88/search_negamax_0x88_perf_tests.js";

import {
      x07_y07_to_0x88_cb,
      test_print_piece_0x88_cb,
      test_compare_chess_board_0x88_cb, set_board_from_fen_0x88_cb, set_fen_from_0x88_cb,
      letter_to_x_coordinate_cb,
      BOARD_SIZE_CB
} from "../chess_engine_0x88/core_0x88_t/chess_board_0x88_t/chess_board_0x88.js";

import {
      ini_random_key_array_64_tk, set_key_from_board_0x88_tk, test_chess_board_key_64_tk,
      test_generation_key_64_tk
} from "../chess_engine_0x88/heuristic_0x88/transposition_table_0x88/transposition_key_0x88.js";

import {
      clear_pv_line_pv, add_move_to_pv_line_pv, save_pv_line_pv, pv_line_to_uci_string_pv,
      MAX_DEPTH_PV, IND_TYPE_VARIANT_PV
} from "../chess_engine_0x88/core_0x88_t/pv_line_0x88/pv_line_0x88.js";

import { Timer_C } from "../browser/timer.js";


/**
 * НАЗНАЧЕНИЕ
 *  
 *  
*/

/** @type {HTMLTextAreaElement} */
const text_chess_game = /** @type {HTMLTextAreaElement} */ (document.getElementById('text_chess_game'));

// Вспомогательная функция для передачи управления браузеру (чтобы он перерисовал textarea)
/**
 * @param {number} ms
 * @returns {Promise<void>}
 */
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

let Tests_perf_R = {
      NAME: "Tests_perf_R",
      timer_O: new Timer_C(),

      iniM() { },

      // Делаем метод асинхронным (добавили async)
      async searching_negamax_test() {
            let chess_board_0x88 = new Int32Array(BOARD_SIZE_CB).fill(0);
            let chess_board_0x88_score = new Int32Array(BOARD_SIZE_CB).fill(0);
            const chess_board_key_64 = new BigUint64Array(1);
            let packing_pv_line = new Int32Array(MAX_DEPTH_PV).fill(0);
            let chess_board_0x88_found_best_score = new Int32Array(BOARD_SIZE_CB).fill(0);
            let node_mm = new Int32Array(1).fill(0);

            pt_ini_stack();
            ini_random_key_array_64_tk();

            // Список всех тестовых позиций
            const positions = [
                  { name: "Initial Position", fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1", depth: 5, nodes: 4865609 },
                  { name: "Position 2", fen: "r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq -", depth: 4, nodes: 4085603 },
                  { name: "Position 3", fen: "8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1", depth: 6, nodes: 11030083 },
                  { name: "Position 4", fen: "r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1", depth: 5, nodes: 15833292 },
                  { name: "Position 5", fen: "rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8", depth: 4, nodes: 2103487 },
                  { name: "Position 6", fen: "r4rk1/1pp1qppp/p1np1n2/2b1p1B1/2B1P1b1/P1NP1N2/1PP1QPPP/R4RK1 w - - 0 10", depth: 4, nodes: 3894594 }
            ];

            text_chess_game.value = "TEST Perf Ifrit Chess Game \n  ";

            // Даём браузеру отрисовать заголовок перед первым расчётом
            await sleep(20);

            for (const pos of positions) {
                  let time_start = Tests_perf_R.timer_O.getCurrentTimeMs();

                  set_board_from_fen_0x88_cb(pos.fen, chess_board_0x88);
                  node_mm[0] = 0; // на всякий случай обнуляем счётчик перед тестом

                  let best_score = pt_searching_negamax(
                        chess_board_0x88, chess_board_0x88_score, chess_board_key_64,
                        packing_pv_line, 0, pos.depth, node_mm, chess_board_0x88_found_best_score
                  );

                  let time_end = Tests_perf_R.timer_O.getCurrentTimeMs();
                  let time_delta = (time_end - time_start) / 1000;
                  let nps = node_mm[0] / time_delta;

                  if (node_mm[0] != pos.nodes) {
                        console.log(`Tests_perf_R -> ${pos.name}`);
                        test_print_piece_0x88_cb(chess_board_0x88);
                        console.log(`Tests_perf_R -> depth_max = ${pos.depth}`);
                        console.log(`Tests_perf_R -> best_score = ${best_score}`);
                        console.log(`Tests_perf_R -> node_mm = ${node_mm[0]}`);
                        console.log(`Tests_perf_R -> node_true = ${pos.nodes}`);
                        console.log("--------------------- \n ");

                        text_chess_game.value += `\n  ${pos.name}`;
                        text_chess_game.value += `\n fen = ${pos.fen}`;
                        text_chess_game.value += `\n depth_max = ${pos.depth}`;
                        text_chess_game.value += `\n best_score = ${best_score}`;
                        text_chess_game.value += `\n node_mm = ${node_mm[0]}`;
                        text_chess_game.value += `\n node_true = ${pos.nodes}`;
                        text_chess_game.value += `\n --------------------- \n  `;
                  } else {
                        console.log(`Tests_perf_R -> ${pos.name} OK depth_max = ${pos.depth}`);
                        console.log(`Tests_perf_R -> time_delta = ${time_delta}`);
                        console.log(`Tests_perf_R -> node_mm = ${node_mm[0]}`);
                        console.log(`Tests_perf_R -> nps = ${nps}\n `);

                        text_chess_game.value += `\n ${pos.name} OK depth_max = ${pos.depth}`;
                        text_chess_game.value += `\n fen = ${pos.fen}`;
                        text_chess_game.value += `\n time_delta = ${time_delta}`;
                        text_chess_game.value += `\n node_mm = ${node_mm[0]}`;
                        text_chess_game.value += `\n nps = ${nps}\n  `;
                  }

                  // Прокручиваем вниз к новым строкам
                  //text_chess_game.scrollTop = text_chess_game.scrollHeight;

                  // КЛЮЧЕВАЯ СТРОКА: отпускаем поток на 20 мс, чтобы браузер перерисовал textarea
                  await sleep(20);
            }
      },

      go() {
            console.log("Tests_perf_R -> Start Perf Tests");
            Tests_perf_R.searching_negamax_test();
      }
};

export { Tests_perf_R };

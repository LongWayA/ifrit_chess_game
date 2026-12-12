// @ts-check
/** 
 * @copyright Copyright (c) 2026, AnBr75 and/or its affiliates. All rights reserved.
 * @author AnBr75
 * @name bratko_kopec_tests.js
 * @version created 26.11m.2026
 * Code review: Gemini 4 Hydrogen
*/

import {
      searching_iterative_deepening_r
} from "../chess_engine_0x88/search_nm_ab_0x88/i_search_root_0x88.js";

import { ChessEngine_0x88_С } from "../chess_engine_0x88/i_chess_engine_0x88.js";

import {
      set_board_from_fen_0x88_cb, test_print_piece_0x88_f_cb,
      BOARD_SIZE_CB
} from "../chess_engine_0x88/core_0x88_t/chess_board_0x88_t/chess_board_0x88.js";

import { Timer_C } from "../browser/timer.js";

/** @type {HTMLTextAreaElement} */
const text_chess_game = /** @type {HTMLTextAreaElement} */ (document.getElementById('text_chess_game'));

/**
 * Пауза для обновления интерфейса браузером
 * @param {number} ms
 * @returns {Promise<void>}
 */
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Добавляет строку в textarea и прокручивает вниз
 * @param {string} text
 */
function logToArea(text) {
      if (!text_chess_game) return;
      text_chess_game.value += text + "\n";
      text_chess_game.scrollTop = text_chess_game.scrollHeight;
}

let Tests_B_K = {

      timer_O: new Timer_C(),

      async test() {
            const chess_board_0x88_start_from_fen = new Int32Array(BOARD_SIZE_CB).fill(0);

            /** @type {import('../chess_engine_0x88/search_nm_ab_0x88/i_search_root_0x88').return_search_result} */
            let return_search_result;

            let chessEngine_0x88_O = new ChessEngine_0x88_С();

            ///////////////////////////////////////////////////////
            // глубина поиска 
            const depth_max = 10;
            ///////////////////////////////////////////////////////

            let success = 0;
            let failure = 0;

            // Объединённый список позиций и эталонных ходов (поддерживает несколько правильных ходов)
            const bk_positions = [
                  { id: "BK.03", fen: "2q1rr1k/3bbnnp/p2p1pp1/2pPp3/PpP1P1P1/1P2BNNP/2BQ1PRK/7R b - - 0 1", bestMoves: ["bestmove ♟f6-f5 "] },
                  { id: "BK.12", fen: "r3r1k1/ppqb1ppp/8/4p1NQ/8/2P5/PP3PPP/R3R1K1 b - - 0 1", bestMoves: ["bestmove ♝d7-f5 "] },
                  { id: "BK.14", fen: "rnb2r1k/pp2p2p/2pp2p1/q2P1p2/8/1Pb2NP1/PB2PPBP/R2Q1RK1 w - - 0 1", bestMoves: ["bestmove ♕d1-d2 ", "bestmove ♕d1-e1 "] },
                  { id: "BK.15", fen: "2r3k1/1p2q1pp/2b1pr2/p1pp4/6Q1/1P1PP1R1/P1PN2PP/5RK1 w - - 0 1", bestMoves: ["bestmove ♕g4xg7 "] },
                  { id: "BK.21", fen: "3rn2k/ppb2rpp/2ppqp2/5N2/2P1P3/1P5Q/PB3PPP/3RR1K1 w - - 0 1", bestMoves: ["bestmove ♘f5-h6 "] },
                  { id: "BK.24", fen: "r2qnrnk/p2b2b1/1p1p2pp/2pPpp2/1PP1P3/PRNBB3/3QNPPP/5RK1 w - - 0 1", bestMoves: ["bestmove ♙f2-f4 "] },
                  { id: "BK.01", fen: "1k1r4/pp1b1R2/3q2pp/4p3/2B5/4Q3/PPP2B2/2K5 b - - 0 1", bestMoves: ["bestmove ♛d6-d1 "] },
                  { id: "BK.07", fen: "1nk1r1r1/pp2n1pp/4p3/q2pPp1N/b1pP1P2/B1P2R2/2P1B1PP/R2Q2K1 w - - 0 1", bestMoves: ["bestmove ♘h5-f6 "] },
                  { id: "BK.11", fen: "2r1nrk1/p2q1ppp/bp1p4/n1pPp3/P1P1P3/2PBB1N1/4QPPP/R4RK1 w - - 0 1", bestMoves: ["bestmove ♙f2-f4 "] },
                  { id: "BK.16", fen: "r1bqkb1r/4npp1/p1p4p/1p1pP1B1/8/1B6/PPPN1PPP/R2Q1RK1 w kq - 0 1", bestMoves: ["bestmove ♘d2-e4 "] },
                  { id: "BK.17", fen: "r2q1rk1/1ppnbppp/p2p1nb1/3Pp3/2P1P1P1/2N2N1P/PPB1QP2/R1B2RK1 b - - 0 1", bestMoves: ["bestmove ♟h7-h5 "] },
                  { id: "BK.19", fen: "3rr3/2pq2pk/p2p1pnp/8/2QBPP2/1P6/P5PP/4RRK1 b - - 0 1", bestMoves: ["bestmove ♜e8xe4 "] },
                  { id: "BK.22", fen: "2r2rk1/1bqnbpp1/1p1ppn1p/pP6/N1P1P3/P2B1N1P/1B2QPP1/R2R2K1 b - - 0 1", bestMoves: ["bestmove ♝b7xe4 "] },
                  { id: "BK.05", fen: "r1b2rk1/2q1b1pp/p2ppn2/1p6/3QP3/1BN1B3/PPP3PP/R4RK1 w - - 0 1", bestMoves: ["bestmove ♘c3-d5 ", "bestmove ♙a2-a4 "] },

                  { id: "BK.02", fen: "3r1k2/4npp1/1ppr3p/p6P/P2PPPP1/1NR5/5K2/2R5 w - - 0 1", bestMoves: ["bestmove ♙d4-d5 "] },
                  { id: "BK.04", fen: "rnbqkb1r/p3pppp/1p6/2ppP3/3N4/2P5/PPP1QPPP/R1B1KB1R w KQkq - 0 1", bestMoves: ["bestmove ♙e5-e6 "] },
                  { id: "BK.06", fen: "2r3k1/pppR1pp1/4p3/4P1P1/5P2/1P4K1/P1P5/8 w - - 0 1", bestMoves: ["bestmove ♙g5-g6 "] },
                  { id: "BK.08", fen: "4b3/p3kp2/6p1/3pP2p/2pP1P2/4K1P1/P3N2P/8 w - - 0 1", bestMoves: ["bestmove ♙f4-f5 "] },
                  { id: "BK.09", fen: "2kr1bnr/pbpq4/2n1pp2/3p3p/3P1P1B/2N2N1Q/PPP3PP/2KR1B1R w - - 0 1", bestMoves: ["bestmove ♙f4-f5 "] },
                  { id: "BK.10", fen: "3rr1k1/pp3pp1/1qn2np1/8/3p4/PP1R1P2/2P1NQPP/R1B3K1 b - - 0 1", bestMoves: ["bestmove ♞c6-e5 "] },
                  { id: "BK.13", fen: "r2q1rk1/4bppp/p2p4/2pP4/3pP3/3Q4/PP1B1PPP/R3R1K1 w - - 0 1", bestMoves: ["bestmove ♙b2-b4 "] },
                  { id: "BK.18", fen: "r1bq1rk1/pp2ppbp/2np2p1/2n5/P3PP2/N1P2N2/1PB3PP/R1B1QRK1 b - - 0 1", bestMoves: ["bestmove ♞c5-b3 "] },
                  { id: "BK.20", fen: "r4k2/pb2bp1r/1p1qp2p/3pNp2/3P1P2/2N3P1/PPP1Q2P/2KRR3 w - - 0 1", bestMoves: ["bestmove ♙g3-g4 "] },
                  { id: "BK.23", fen: "r1bqk2r/pp2bppp/2p5/3pP3/P2Q1P2/2N1B3/1PP3PP/R4RK1 b kq - 0 1", bestMoves: ["bestmove ♟f7-f6 "] },
            ];

            if (text_chess_game) {
                  text_chess_game.value = `TEST Bratko-Kopec Ifrit (depth_max = ${depth_max})\n=========================================\n`;
            }
            await sleep(20);

            const total_start = Tests_B_K.timer_O.getCurrentTimeMs();

            for (let i = 0; i < bk_positions.length; i++) {
                  const pos = bk_positions[i];
                  const pos_start = Tests_B_K.timer_O.getCurrentTimeMs();

                  return_search_result = searching_iterative_deepening_r(chessEngine_0x88_O, pos.fen, depth_max);
                  const best_move = return_search_result.best_move_f;
                  const pos_time = ((Tests_B_K.timer_O.getCurrentTimeMs() - pos_start) / 1000).toFixed(2);

                  const is_ok = pos.bestMoves.includes(best_move);

                  console.log("\n===================================================");
                  console.log(`bratko_kopec_tests.js -> #${i} (${pos.id})`);

                  if (is_ok) {
                        success++;
                        console.log(`success = ${success} | SUCCESS`);
                        logToArea(`[${i + 1}/24] ${pos.id}: OK (${pos_time}s) -> ${best_move.trim()}`);
                  } else {
                        failure++;
                        console.log(`failure = ${failure} | FAILURE`);
                        logToArea(`[${i + 1}/24] ${pos.id}: FAIL (${pos_time}s)`);
                        logToArea(`   Found:    ${best_move.trim()}`);
                        logToArea(`   Expected: ${pos.bestMoves.map(m => m.trim()).join(" or ")}`);
                  }

                  set_board_from_fen_0x88_cb(pos.fen, chess_board_0x88_start_from_fen);
                  test_print_piece_0x88_f_cb(chess_board_0x88_start_from_fen);
                  console.log(`Expected: ${pos.bestMoves.join(" | ")}`);
                  console.log(`Found:    ${best_move}`);

                  // Даём браузеру перерисовать textarea после каждой позиции
                  await sleep(20);
            }

            const total_time = ((Tests_B_K.timer_O.getCurrentTimeMs() - total_start) / 1000).toFixed(2);

            console.log(`\nTotal: Success = ${success}, Failure = ${failure}, Time = ${total_time}s`);
            logToArea("=========================================");
            logToArea(`DONE in ${total_time}s | Success: ${success}/24 | Failure: ${failure}/24`);
      }
};

export { Tests_B_K };

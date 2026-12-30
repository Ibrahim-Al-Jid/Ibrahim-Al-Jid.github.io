/**
 * In an Arabic paragraph the bidi algorithm reorders a Latin run that carries
 * digits: "F1" renders as "1F", and "PR-AUC 0.803" swaps its two halves. Isolate
 * every run that holds a digit so it keeps its own direction and its own
 * internal order. Runs are matched across single spaces so a label and its
 * number ("PR-AUC 0.803", "top 5%") stay one unit; the match stops at the first
 * character that is not Latin, a digit or punctuation.
 */
const RUN = /[A-Za-z0-9][A-Za-z0-9@._+\-,\/%]*(?: [A-Za-z0-9][A-Za-z0-9@._+\-,\/%]*)*/g;

export const isolate = (text?: string): string =>
  !text ? '' : text.replace(RUN, (run) => (/\d/.test(run) ? `<bdi dir="ltr">${run}</bdi>` : run));

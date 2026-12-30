/**
 * In an Arabic paragraph, a Latin token that mixes letters and digits (F1,
 * NDCG@10, top-5) is reordered by the bidi algorithm exactly the way a bare
 * number is: "F1" renders as "1F". Isolate every token that carries a digit so
 * the run keeps its own direction. Plain Latin words are left alone; they
 * already read left to right as a unit.
 */
const TOKEN = /[A-Za-z0-9][A-Za-z0-9@._+\-]*(?:\s?(?:%|CI|GB|MB))?/g;

export const isolate = (text?: string): string =>
  !text
    ? ''
    : text.replace(TOKEN, (tok) => (/\d/.test(tok) ? `<bdi dir="ltr">${tok}</bdi>` : tok));

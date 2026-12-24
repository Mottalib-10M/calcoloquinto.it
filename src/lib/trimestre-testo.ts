/** Phrase du trimestre : « in corso » seulement si un décret saisi couvre la date du build ; sinon la formule « ultimo trimestre pubblicato ». */
import type { Helpers } from './guide-types';
export const trim = (H: Pick<Helpers, 'M' | 'today'>, inCorso: string, altrimenti: string) => (H.M.trimestreDi(H.today) >= 0 ? inCorso : altrimenti);

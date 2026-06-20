// Arquivo: data/index.js
// Este arquivo importa todos os decks individuais e os exporta
// como um único objeto para ser usado pela aplicação.

import { gp } from './gp.js';
import { te } from './te.js';
import { java } from './java.js';
import { ai } from './ai.js';
import { prog } from './prog.js';
import { pmbok } from './pmbok.js';
import { bpmn } from './bpmn.js';
import { pmc } from './pmc.js';
import { pitch } from './pitch.js';
import { comms } from './comms.js';
import { exams } from './exams.js';
import { bizauto } from './bizauto.js';
import { branding } from './branding.js';
import { direitoMilitar } from './direitoMilitar.js';
import { direitoMilitarAvancado } from './direitoMilitarAvancado.js';
import { biomedIntrod } from './biomedIntrod.js';
import { biomedCalculo } from './biomedCalculo.js';
import { biomedBioetica } from './biomedBioetica.js';
import { biomedBioseguranca } from './biomedBioseguranca.js';
import { biomedBioestatistica } from './biomedBioestatistica.js';
import { biomedEpidemiologia } from './biomedEpidemiologia.js';
import { biomedSaudeColetiva } from './biomedSaudeColetiva.js';
import { matCalculo } from './matCalculo.js';
import { matEstatistica } from './matEstatistica.js';

gp.discipline = "Gestão e Negócios"; gp.category = "Aprofundamento";
te.discipline = "Engenharia de Software"; te.category = "Dicas";
java.discipline = "Engenharia de Software"; java.category = "Aprofundamento";
ai.discipline = "Engenharia de Software"; ai.category = "Conteúdo Especializado";
prog.discipline = "Engenharia de Software"; prog.category = "Introdução";
pmbok.discipline = "Gestão e Negócios"; pmbok.category = "Introdução";
bpmn.discipline = "Gestão e Negócios"; bpmn.category = "Dicas";
pmc.discipline = "Gestão e Negócios"; pmc.category = "Conteúdo Especializado";
pitch.discipline = "Comunicação"; pitch.category = "Dicas";
comms.discipline = "Comunicação"; comms.category = "Introdução";
exams.discipline = "Diversos"; exams.category = "Dicas";
bizauto.discipline = "Gestão e Negócios"; bizauto.category = "Conteúdo Especializado";
branding.discipline = "Comunicação"; branding.category = "Aprofundamento";
direitoMilitar.discipline = "Direito"; direitoMilitar.category = "Introdução";
direitoMilitarAvancado.discipline = "Direito"; direitoMilitarAvancado.category = "Aprofundamento";

biomedIntrod.discipline = "Biomedicina"; biomedIntrod.category = "Introdução";
biomedCalculo.discipline = "Biomedicina"; biomedCalculo.category = "Conteúdo Especializado";
biomedBioetica.discipline = "Biomedicina"; biomedBioetica.category = "Aprofundamento";
biomedBioseguranca.discipline = "Biomedicina"; biomedBioseguranca.category = "Dicas";
biomedBioestatistica.discipline = "Biomedicina"; biomedBioestatistica.category = "Conteúdo Especializado";
biomedEpidemiologia.discipline = "Biomedicina"; biomedEpidemiologia.category = "Aprofundamento";
biomedSaudeColetiva.discipline = "Biomedicina"; biomedSaudeColetiva.category = "Introdução";

matCalculo.discipline = "Matemática Básica"; matCalculo.category = "Introdução";
matEstatistica.discipline = "Matemática Básica"; matEstatistica.category = "Aprofundamento";

export const studyDecks = {
    gp,
    te,
    java,
    ai,
    prog,
    pmbok,
    bpmn,
    pmc,
    pitch,
    comms,
    exams,
    bizauto,
    branding,
    direitoMilitar,
    direitoMilitarAvancado,
    biomedIntrod,
    biomedCalculo,
    biomedBioetica,
    biomedBioseguranca,
    biomedBioestatistica,
    biomedEpidemiologia,
    biomedSaudeColetiva,
    matCalculo,
    matEstatistica
};
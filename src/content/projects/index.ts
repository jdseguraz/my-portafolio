/**
 * Every project on the portfolio, in display order: the first ones ride the featured ring.
 *
 * To add a project: create `src/content/projects/<slug>.ts` (copy an existing one), put its
 * images in `public/projects/<slug>/`, then import it here where it should appear.
 * Set `draft: true` on an entry to keep it off the site.
 */
import type { ProjectEntry } from '@/lib/projects/types';
import xtelarMonitor from './xtelar-monitor';
import spaceportGuajira from './spaceport-guajira';
import emiDispatch from './emi-dispatch';
import biomax from './biomax';
import loft from './loft';
import niloPos from './nilo-pos';
import nilo from './nilo';
import trabelBi from './trabel-bi';
import dialogica from './dialogica';
import agiltech from './agiltech';
import aforix from './aforix';
import xtelar from './xtelar';
import vinci from './vinci';
import suppliesAndServices from './supplies-and-services';
import animeApp from './anime-app';
import panzerottisInventario from './panzerottis-inventario';
import nova from './nova';
import xoriSpace from './xori-space';
import contraluz from './contraluz';
import laudesign from './laudesign';
import unioncoop from './unioncoop';
import cryptoInv from './crypto-inv';
import simiConcejoMedellin from './simi-concejo-medellin';

export const projectEntries: ProjectEntry[] = [
  xtelarMonitor,
  spaceportGuajira,
  emiDispatch,
  loft,
  niloPos,
  nilo,
  trabelBi,
  dialogica,
  agiltech,
  aforix,
  xtelar,
  biomax,
  vinci,
  suppliesAndServices,
  animeApp,
  panzerottisInventario,
  nova,
  xoriSpace,
  contraluz,
  laudesign,
  unioncoop,
  cryptoInv,
  simiConcejoMedellin,
];

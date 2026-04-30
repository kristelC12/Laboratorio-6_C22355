import * as storage from "./modules/storage.js";
import { mountUI } from "./modules/ui.js";

// index.js no manipula el DOM directamente. Solo inicializa módulos.
mountUI();
storage.init();

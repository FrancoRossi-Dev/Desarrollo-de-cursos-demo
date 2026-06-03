// AreaFormacion
export type { AreaFormacion }                                    from './areasFormacion';
export { getAreas, getAreaById }                                 from './areasFormacion';

// UnidadUTE
export type { UnidadUTE }                                        from './unidades';
export { getUnidades, getUnidadById }                            from './unidades';

// FuncionarioUTE
export type { FuncionarioUTE, FuncionarioRole }                  from './funcionarios';
export { getFuncionarios, getFuncionarioById,
         getTecnicosDesarrollo, getManagersDesarrollo }           from './funcionarios';

// Empresa
export type { Empresa, EmpresaContacto }                         from './empresas';
export { getEmpresas, getEmpresaById, getProveedoras }           from './empresas';

// CentroTecnico
export type { CentroTecnico }                                    from './centrosTecnicos';
export { getCentrosTecnicos, getCentroById }                     from './centrosTecnicos';

// Participante
export type { Participante }                                     from './participantes';
export { getParticipantes, getParticipantesByFuncionario }       from './participantes';

// Transaccion
export type { Transaccion }                                      from './transacciones';
export { getTransacciones, getTransaccionById,
         getTransaccionesByTecnico }                             from './transacciones';

// ProcesoGestion + Estado
export type { ProcesoGestion, Estado, EstadoNombre }             from './procesosGestion';
export { getProcesos, getProcesoByTransaccion,
         getEstados, getEstadoById }                             from './procesosGestion';

// ObjetoCompra
export type { ObjetoCompra, ObjetoCompraTipo,
              CursoObj, MaterialObj, ImpresionObj,
              AlmuerzoObj, AlojamientoObj }                      from './objetosCompra';
export { getObjetosCompra, getObjetoById, getObjetosByTipo,
         getObjetosByTransaccion,
         isCurso, isMaterial, isAlmuerzo,
         addObjetoCompra, updateObjetoCompra, deleteObjetoCompra } from './objetosCompra';

// Documentos
export type { HojaServicio, EntradaMercancia }                   from './documentos';
export { getHojasServicio, getEntradasMercancia }                from './documentos';

// Vencimientos (recurring purchase tracker)
export type { Vencimiento, UrgenciaNivel }                       from './vencimientos';
export { getVencimientos, getVencimientoById }                   from './vencimientos';

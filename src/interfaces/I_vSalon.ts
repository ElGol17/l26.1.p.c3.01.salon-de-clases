import Cl_mEstudiante from "../models/Cl_mEstudiante";

export interface I_vSalon {
  onNuevoEstudiante(callback: () => void): void;
  mostrarEstudiantes({
    Estudiantes,
    cntEstudiantesProcesados,
    ultimaEdad,
    nombresEdadSuperiorUltimo,
  }: {
    Estudiantes: Cl_mEstudiante[];
    cntEstudiantesProcesados: number;
    ultimaEdad: number;
    nombresEdadSuperiorUltimo: string[];
  }): void;
}
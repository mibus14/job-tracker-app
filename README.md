# Job Tracker App

Aplicación para rastrear aplicaciones laborales enviadas: empresa, puesto, estado, fechas, salario y notas — todo en un solo lugar.

**Demo:** [Ver demo](#) · **Portafolio:** [mibus14.vercel.app](#)

---

## El problema que resuelve

Cuando aplicas a muchos puestos en paralelo, es fácil perder el hilo: ¿a qué empresas apliqué? ¿En qué estado va cada proceso? ¿Me falta hacer follow-up?

Esta app resuelve eso con un dashboard simple y funcional.

---

## Features

- **CRUD completo** — Agregar, editar y eliminar aplicaciones
- **Estados de seguimiento** — Aplicado / Entrevista / Prueba técnica / Oferta / Rechazado / Descartado
- **Cambio rápido de estado** — Directo desde la tarjeta, sin abrir el formulario
- **Búsqueda en tiempo real** — Por empresa o puesto
- **Filtro por estado** — Ver solo las que están en entrevista, por ejemplo
- **Métricas automáticas** — Total, entrevistas, ofertas, rechazados y tasa de respuesta
- **Persistencia local** — Los datos se guardan en localStorage, nada se pierde al recargar
- **UI responsiva** — Funciona en mobile y desktop
- **Demo data incluida** — Arranca con 3 aplicaciones de ejemplo

---

## Stack

| Tecnología | Uso |
|---|---|
| React 19 | UI y estado |
| TypeScript | Tipos estáticos |
| Tailwind CSS v4 | Estilos |
| Vite | Build tool |
| Lucide React | Iconos |
| LocalStorage | Persistencia |

---

## Instalación

```bash
git clone https://github.com/mibus14/job-tracker-app
cd job-tracker-app
npm install
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173)

---

## Build para producción

```bash
npm run build
# Output en dist/
```

---

## Estructura del proyecto

```
src/
  components/
    JobCard.tsx      # Tarjeta de aplicación con acciones
    JobForm.tsx      # Formulario para crear/editar
    Metrics.tsx      # Métricas y barra de progreso
  App.tsx            # Componente principal + layout
  useJobs.ts         # Hook con lógica CRUD y localStorage
  types.ts           # Tipos TypeScript compartidos
  index.css          # Tailwind CSS
  main.tsx           # Entry point
```

---

## Decisiones técnicas

**¿Por qué LocalStorage y no un backend?**
Para este caso de uso es suficiente. Los datos son del usuario, en su navegador. Si se necesita sync entre dispositivos, se puede agregar Supabase en una futura versión sin cambiar mucho la arquitectura.

**¿Por qué un custom hook (`useJobs`)?**
Separar la lógica de estado de la UI hace el código más mantenible y testeable. El componente `App` solo se preocupa de la presentación.

---

## Próximas mejoras

- [ ] Exportar aplicaciones a CSV
- [ ] Recordatorios por fecha de follow-up
- [ ] Estadísticas avanzadas con gráficas
- [ ] Sync en la nube con Supabase
- [ ] Tests unitarios con Vitest

---

## Autor

**Cristopher Salcedo Aguilar** — Desarrollador Web Junior
crisunipersonal@gmail.com · linkedin.com/in/cristopher-salcedo-aguilar
Portafolio: [mibus14.vercel.app](#)

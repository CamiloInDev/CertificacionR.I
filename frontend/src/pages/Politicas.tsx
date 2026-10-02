export default function Politicas() {
  return (
    <div>
      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold safety-stripe">Políticas</h1>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow-md border border-gray-100 p-8 md:p-10">
          <h2 className="text-2xl font-bold text-primary mb-6 safety-stripe">
            Política de Habeas Data y Tratamiento de Datos Personales
          </h2>

          <div className="text-gray-700 space-y-5 leading-relaxed mt-8">
            <p>
              INSTITUTO R.I. S.A.S., identificado con NIT 830.026.824-6, es el responsable del tratamiento de
              los datos personales que recolecta, en cumplimiento de la Ley 1581 de 2012 y el Decreto 1377 de
              2013, compilado en el Capítulo 25 del Decreto 1074 de 2015 (Único Reglamentario del Sector
              Comercio, Industria y Turismo).
            </p>

            <p>
              Esta política aplica a todas las bases de datos, físicas o digitales, que contengan datos de
              colaboradores, candidatos, clientes, aspirantes a procesos de certificación o inspección,
              proveedores, contratistas y visitantes de la página web y de las instalaciones de INSTITUTO RI.
            </p>

            <div>
              <h3 className="font-bold text-primary mb-2">Finalidades del tratamiento</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>Realizar los procesos de certificación e inspección y prestar los servicios contratados.</li>
                <li>Atender al cliente, confirmar órdenes de servicio, facturar y gestionar los pagos.</li>
                <li>Validar la información suministrada y verificar la identidad del titular.</li>
                <li>Enviar información comercial sobre servicios, eventos y evaluaciones de calidad.</li>
                <li>Atender peticiones, quejas y reclamos, y apoyar la mejora continua del Sistema Integrado de Gestión.</li>
                <li>Cumplir obligaciones contractuales, legales, contables y tributarias.</li>
              </ul>
            </div>

            <p>
              El tratamiento se realiza con autorización previa, expresa e informada del titular. Los datos
              sensibles, como información de salud o datos biométricos, solo se tratan con autorización expresa
              y escrita, y su suministro es facultativo.
            </p>

            <div>
              <h3 className="font-bold text-primary mb-2">Derechos del titular</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>Conocer, actualizar y rectificar sus datos personales.</li>
                <li>Solicitar prueba de la autorización otorgada.</li>
                <li>Ser informado sobre el uso que se ha dado a sus datos.</li>
                <li>Revocar la autorización y/o solicitar la supresión de sus datos.</li>
                <li>Acceder en forma gratuita a sus datos personales.</li>
                <li>Presentar quejas ante la Superintendencia de Industria y Comercio.</li>
              </ul>
            </div>

            <p>
              Para ejercer estos derechos, el titular, su representante o causahabiente puede escribir a
              calidad@grupori.com indicando su nombre, documento de identidad, la descripción de la solicitud y
              los soportes correspondientes. Las consultas se atienden dentro de los diez (10) días hábiles
              siguientes a su recibo y los reclamos dentro de los quince (15) días hábiles.
            </p>

            <p>
              INSTITUTO RI aplica medidas técnicas, administrativas y físicas para proteger la información y
              guarda confidencialidad sobre los datos personales, incluso después de finalizada la relación con
              el titular. Cualquier cambio sustancial a esta política será comunicado oportunamente.
            </p>

            <p>
              Canales de atención: Calle 85 # 24-39, Bogotá D.C. Teléfonos: 320 4899312 · 314 2564158 · 310
              3948538. Correo electrónico: calidad@grupori.com.
            </p>
          </div>
        </div>

        <a
          href="/static/brochures/PE-PO-017-Politica-Habeas-Data-V2.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-8 bg-white rounded-lg shadow-md border border-gray-100 p-6 hover:shadow-xl hover:border-secondary transition-all flex items-center gap-4"
        >
          <svg viewBox="0 0 24 24" className="w-12 h-12 shrink-0" aria-hidden="true">
            <path fill="#e2574c" d="M6 2a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6H6z" />
            <path fill="#f2a19a" d="M14 2v6h6z" />
            <text x="12" y="17.5" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#fff">
              PDF
            </text>
          </svg>
          <div className="flex-1 min-w-0">
            <p className="font-bold text-primary leading-snug">
              Política de Habeas Data y Tratamiento de Datos Personales
            </p>
            <p className="text-xs text-gray-500 mt-1">PE-PO-017 · Versión 2 · 04/08/2026</p>
          </div>
          <span className="hidden sm:inline-flex items-center gap-2 bg-secondary text-primary font-bold px-5 py-2 rounded group-hover:bg-secondary-light transition-colors text-sm shrink-0">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v12m0 0l-4-4m4 4l4-4M5 20h14" />
            </svg>
            Descargar
          </span>
        </a>
      </section>

    </div>
  )
}

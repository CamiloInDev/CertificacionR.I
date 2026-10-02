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
            Autorización Tratamiento de Datos Personales
          </h2>

          <div className="text-gray-700 space-y-5 leading-relaxed mt-8">
            <p>
              Los datos personales aquí recolectados serán recolectados, almacenados, procesados, usados,
              compilados, transmitidos, transferidos, actualizados y dispuestos conforme lo establece la Ley
              1581 de 2012, el Decreto 1377 de 2013, compilado en el capítulo 25 del Decreto 1074 de 2015
              (Único Reglamentario del Sector Comercio, industria y Turismo).
            </p>

            <p>
              La sociedad INSTITUTO RI SAS. como responsable del tratamiento de los datos personales aquí
              consignados, en cumplimiento de la Ley 1581 de 2012 y del Decreto 1377 de 2013, informa al
              titular de los datos personales que le asisten los siguientes derechos: acceder a sus datos
              personales; conocer, actualizar y rectificar sus datos personales; solicitar prueba de la
              autorización otorgada; revocar la autorización y/o solicitar la supresión del dato y en general
              todos los derechos consignados en el artículo 8 de la Ley 1581 de 2012.
            </p>

            <p>
              Me ha sido informado (a) la finalidad de la recolección de los datos personales, la cual
              consiste en: validar la información suministrada, tratamiento y protección de mis datos. El
              INSTITUTO RI SAS. garantizará la confidencialidad, libertad, seguridad, veracidad, transparencia,
              acceso y circulación restringida de mis datos y se reservará el derecho de modificar su Política
              de Tratamiento de Datos Personales en cualquier momento. Cualquier cambio será informado y
              publicado oportunamente en la página web del INSTITUTO RI SAS.
            </p>

            <p>
              Estos derechos derivados de la protección de datos los puedo ejercer a través de los canales
              dispuestos por el INSTITUTO RI SAS según lo establecido para ello por la Política de Tratamiento
              de datos personales disponibles en la página web https://grupori.com/ a la dirección: Calle 85
              #24-39, en la ciudad de Bogotá, Teléfonos: 320 4899312 · 314 2564158 · 310 3948538, correo
              electrónico: calidad@grupori.com.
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

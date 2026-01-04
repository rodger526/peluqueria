import React, { useState, useEffect } from 'react';
import { motion } from "framer-motion";
import { Palette, Sparkles, MapPin, Phone, Mail, Instagram, CalendarDays, Pen, PartyPopper, Brush, Hand } from 'lucide-react';
import { FaTiktok, FaFacebook } from 'react-icons/fa';
import { RiQuillPenAiLine } from "react-icons/ri";
import { PiEyeClosedDuotone } from "react-icons/pi";
import { CgGirl } from "react-icons/cg";
import { GiHairStrands } from "react-icons/gi";
import perfil from './imagenes/perfil.jpeg';
import logo from './imagenes/logo.jpeg';
import { toast, Toaster } from 'react-hot-toast';

export default function App() {
  const whatsappNumber = "+" + "593989475637";
  const [showBookingModal, setShowBookingModal] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const servicesData = [
    {
      icon: <GiHairStrands className="text-[#7A7A7A] w-16 h-16 mx-auto mb-4" />,
      title: "Cortes de Cabello para Damas",
      text: "Resalta tu belleza con cortes modernos y personalizados, adaptados a tu estilo y las últimas tendencias."
    },
    {
      icon: <Palette className="text-[#7A7A7A] w-16 h-16 mx-auto mb-4" />,
      title: "Coloración Profesional",
      text: "Mechas, rayitos, tintes, balayage y otras técnicas actuales que realzan tu estilo y personalidad con colores vibrantes y duraderos."
    },
    {
      icon: <Sparkles className="text-[#7A7A7A] w-16 h-16 mx-auto mb-4" />,
      title: "Tratamientos Capilares",
      text: "Alisado exprés, keratina, laminado, botox capilar y más para revitalizar, nutrir y restaurar la salud de tu cabello."
    },
    {
      icon: <CgGirl className="text-[#7A7A7A] w-16 h-16 mx-auto mb-4" />,
      title: "Cuidado Facial y Corporal",
      text: "Depilación de cejas con diseño y precisión, y otros servicios estéticos que complementan tu belleza integral."
    },
    {
      icon: <PiEyeClosedDuotone className="text-[#7A7A7A] w-16 h-16 mx-auto mb-4" />,
      title: "Extensiones y Estética de Pestañas",
      text: "Pestañas punto a punto, lifting de pestañas y más para realzar tu mirada con un efecto natural o dramático."
    },
    {
      icon: <Pen className="text-[#7A7A7A] w-16 h-16 mx-auto mb-4" />,
      title: "Pigmentación y Diseño de Cejas",
      text: "Técnicas precisas de pigmentación y diseño que enmarcan y definen tu rostro a la perfección, resaltando tu mirada."
    },
    {
      icon: <PartyPopper className="text-[#7A7A7A] w-16 h-16 mx-auto mb-4" />,
      title: "Peinados para Toda Ocasión",
      text: "Desde lo clásico hasta lo más atrevido, creamos el peinado ideal para bodas, fiestas, graduaciones o cualquier evento especial."
    },
    {
      icon: <Brush className="text-[#7A7A7A] w-16 h-16 mx-auto mb-4" />,
      title: "Maquillaje Profesional",
      text: "Maquillaje para bodas, fiestas, sesiones de fotos o simplemente para lucir radiante y segura en tu día a día."
    },
    {
      icon: <RiQuillPenAiLine className="text-[#7A7A7A] w-16 h-16 mx-auto mb-4" />,
      title: "Uñas y Manos Perfectas",
      text: "Uñas acrílicas, poligel, sogel, técnica híbrida, esmaltado semipermanente y tradicional para un look impecable en tus manos."
    },
    {
      icon: <Hand className="text-[#7A7A7A] w-16 h-16 mx-auto mb-4" />,
      title: "Manicura y Pedicura",
      text: "Servicios completos de manicura y pedicura para un acabado impecable y un cuidado profundo de tus manos y pies."
    },
    {
      icon: <CalendarDays className="text-[#7A7A7A] w-16 h-16 mx-auto mb-4" />,
      title: "Asesoría de Imagen",
      text: "Descubre el look que mejor te representa con una consulta personalizada sobre corte, color y estilo."
    }
  ];

  const testimonialsData = [
    {
      name: "Ana Pérez",
      quote: "Mi cabello nunca había lucido tan saludable y vibrante. El corte fue justo lo que buscaba, y el trato fue excelente. ¡Recomiendo 100%!",
      image: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
      name: "Sofía Martínez",
      quote: "El mejor servicio de coloración que he probado. El tono quedó perfecto, y me sentí súper bien atendida. Definitivamente volveré.",
      image: "https://randomuser.me/api/portraits/women/65.jpg"
    },
    {
      name: "Luisa Fernández",
      quote: "Me hicieron un peinado para una boda y quedó espectacular. Recibí muchos halagos y duró toda la noche impecable.",
      image: "https://randomuser.me/api/portraits/women/63.jpg"
    }
  ];


  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F9F9F9] via-[#F9F9F9] to-[#F9F9F9] text-[#333333] font-['Inter']">
      {/* Navbar fija en la parte superior con sombra sutil */}
      <nav className="bg-[#F9F9F9] shadow-md fixed w-full z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo/Nombre de la marca */}
          <div className="flex items-center gap-2 cursor-pointer">
            <img src={logo} alt="Logo" className="h-10 w-auto" />
            <h1 className="text-2xl font-bold text-[#333333]">Estilos, Arte y Belleza</h1>
          </div>
          {/* Enlaces de navegación para pantallas grandes */}
          <div className="space-x-6 hidden md:flex text-[#7A7A7A] font-medium">
            <a href="#inicio" className="hover:text-[#D4AF37] transition-colors duration-300">Inicio</a>
            <a href="#sobre-mi" className="hover:text-[#D4AF37] transition-colors duration-300">Sobre Mí</a>
            <a href="#servicios" className="hover:text-[#D4AF37] transition-colors duration-300">Servicios</a>
            <a href="#galeria" className="hover:text-[#D4AF37] transition-colors duration-300">Galería</a>
            <a href="#testimonios" className="hover:text-[#D4AF37] transition-colors duration-300">Testimonios</a>
            <a href="#contacto" className="hover:text-[#D4AF37] transition-colors duration-300">Contacto</a>
          </div>
          {/* Podrías añadir un botón de menú para móviles aquí si lo deseas */}
        </div>
      </nav>

      {/* Sección Hero - Primera impresión de la página */}
      <motion.section
        id="inicio"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="pt-28 pb-16 flex flex-col-reverse md:flex-row items-center max-w-7xl mx-auto px-6 md:px-12 gap-10"
      >
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-5xl lg:text-6xl font-extrabold mb-4 text-[#333333] leading-tight">
            Transforma tu look,<br /> siéntete <span className="text-[#D4AF37]">única</span>
          </h2>
          <p className="mb-8 text-lg text-[#7A7A7A] max-w-xl mx-auto md:mx-0">
            En "Estilos, Arte y Belleza", nos dedicamos a realzar tu belleza natural con pasión y precisión, cuidando cada detalle para que salgas hermosa y renovada.
          </p>
          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Agenda tu cita por WhatsApp"
            className="inline-flex items-center bg-[#D4AF37] hover:bg-[#B8943D] text-white font-semibold px-8 py-4 rounded-full shadow-lg transition-all duration-300 hover:scale-105 transform active:scale-95"
          >
            <Phone className="mr-2 h-5 w-5" /> Agenda tu cita por WhatsApp
          </a>
        </div>
        {/* Placeholder para la imagen principal en el Hero */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="flex-1 flex justify-center md:justify-end"
        >
          <img
            src="https://i.pinimg.com/736x/d2/f5/d3/d2f5d3d2c76bf34ba180104a4d3aeabb.jpg"
            alt="Estilista profesional trabajando en un salón"
            className="w-full max-w-sm md:max-w-md lg:max-w-lg h-auto rounded-3xl shadow-xl border-4 border-white object-cover"
          />
        </motion.div>
      </motion.section>

      {/* Sección Sobre Mí - Conoce a la estilista */}
      <motion.section
        id="sobre-mi"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="bg-[#EAEAEA] bg-opacity-30 py-16" // Fondo sutil
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex-1 flex justify-center md:justify-start"
          >
            <img
              src={perfil}
              alt="Estilista profesional"
              className="w-full max-w-xs md:max-w-sm lg:max-w-md h-auto rounded-full shadow-lg border-4 border-white object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex-1 text-center md:text-left"
          >
            <h3 className="text-4xl font-bold mb-6 text-[#333333]">Sobre Mí</h3>
            <p className="mb-4 text-lg text-[#7A7A7A]">
              inserte texto profesional

            </p>
            <p className="mb-4 text-lg text-[#7A7A7A]">
              me quede sin ideas
            </p>
            <p className="mb-4 text-lg text-[#7A7A7A]">
              hola a todos
            </p>
            <p className="text-lg text-[#7A7A7A]">
              que hace
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Sección de Servicios - Lista de tratamientos y estilos */}
      <motion.section
        id="servicios"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-6 md:px-12 py-16"
      >
        <h3 className="text-4xl font-bold mb-12 text-[#333333] text-center">Nuestros Servicios</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-center text-[#333333]">
          {servicesData.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              viewport={{ once: true }}
              className="bg-[#F9F9F9] rounded-2xl shadow-lg p-8 hover:shadow-xl transition-transform hover:scale-105 transform border border-[#EAEAEA]"
            >
              {service.icon} {/* Renderiza el icono de Lucide */}
              <h4 className="font-semibold text-2xl mb-3 mt-4 text-[#D4AF37]">{service.title}</h4>
              <p className="text-[#7A7A7A] mb-4">{service.text}</p>
              <p className="font-bold text-lg text-[#333333]">{service.price}</p>
            </motion.div>
          ))}
        </div>
        {/* Botón para solicitar precios detallados o agendar una consulta */}
        <div className="text-center mt-12">
          <button
            onClick={() => setShowBookingModal(true)}
            className="inline-flex items-center bg-[#333333] hover:bg-[#555555] text-white font-semibold px-8 py-4 rounded-full shadow-lg transition-all duration-300 hover:scale-105 transform active:scale-95"
            aria-label="Solicitar Precios o Agendar"
          >
            <CalendarDays className="mr-2 h-5 w-5" /> Solicitar Precios o Agendar
          </button>
        </div>
      </motion.section>

      {/* Sección de Galería - Muestra tus mejores trabajos */}
      <motion.section
        id="galeria"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="bg-[#EAEAEA] bg-opacity-30 py-16"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h3 className="text-4xl font-bold mb-12 text-[#333333] text-center">Galería de Estilos</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              "https://i.pinimg.com/736x/a4/09/94/a40994f954dd050fde1b751420554c05.jpg",
              "https://i.pinimg.com/736x/c3/9f/49/c39f49f8c8803277acf65b360b9fbcd3.jpg",
              "https://i.pinimg.com/736x/ef/b8/8f/efb88fd2cf7f7d3c12ded2092ca8ecca.jpg",
              "https://i.pinimg.com/736x/b4/c4/38/b4c43880b2ebec3707d730250bf80d71.jpg",
              "https://i.pinimg.com/736x/59/fa/3e/59fa3e8ac83f87980f75b5242deb56d6.jpg",
              "https://i.pinimg.com/736x/16/0f/e5/160fe5af1a3e27cebb1d81bd4a4969bd.jpg",
              "https://i.pinimg.com/736x/37/a7/3b/37a73be21fc9e10c00b0a448c8f1efd4.jpg",
              "https://i.pinimg.com/736x/1b/86/73/1b8673a8f4eac1b66a16056e7175086a.jpg"
            ].map((url, i) => (
              <motion.a
                key={i}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <img
                  src={url}
                  alt={`Trabajo de peinado o coloración ${i + 1}`}
                  className="w-full h-64 object-cover rounded-lg shadow-md hover:shadow-xl transition-transform hover:scale-105 transform border border-white"
                />
              </motion.a>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Sección de Testimonios - Opiniones de clientes satisfechos */}
      <motion.section
        id="testimonios"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-6 md:px-12 py-16"
      >
        <h3 className="text-4xl font-bold mb-12 text-[#333333] text-center">Lo que dicen nuestros clientes</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonialsData.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              viewport={{ once: true }}
              className="bg-[#F9F9F9] rounded-2xl shadow-lg p-8 flex flex-col items-center text-center hover:shadow-xl transition-shadow duration-300 transform border border-[#EAEAEA]"
            >
              <img src={testimonial.image} alt={testimonial.name} className="w-20 h-20 rounded-full object-cover mb-4 border-2 border-[#D4AF37]" />
              <p className="text-lg italic text-[#7A7A7A] mb-4">"{testimonial.quote}"</p>
              <p className="font-semibold text-[#D4AF37]">- {testimonial.name}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Contacto y Footer - Información de contacto y mapa */}
      <footer
        id="contacto"
        className="bg-[#F9F9F9] mt-16 py-10 shadow-inner text-center text-[#333333]"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h4 className="text-3xl font-bold mb-6 text-[#333333]">Contáctanos</h4>
          <p className="mb-4 text-lg flex items-center justify-center">
            <MapPin className="mr-2 text-[#D4AF37] w-6 h-6" />
            Dirección: Av. Arias Guerrero, Atrás del parque, Las Golondrinas
          </p>
          <p className="mb-4 text-lg flex items-center justify-center">
            <Phone className="mr-2 text-[#D4AF37] w-6 h-6" />
            WhatsApp: <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[#D4AF37] ml-1 transition-colors duration-300"
              aria-label={`WhatsApp: ${whatsappNumber}`}
            >
              {whatsappNumber}
            </a>
          </p>
          <p className="mb-6 text-lg flex items-center justify-center">
            <Mail className="mr-2 text-[#D4AF37] w-6 h-6" />
            Correo: <a href="mailto:nosemeocurreuncorreo@gmail.com" className="underline hover:text-[#D4AF37] ml-1 transition-colors duration-300">ammm@gmail.com</a>
          </p>

          {/* Iconos de Redes Sociales */}
          <div className="flex justify-center space-x-6 mb-10">
            <a
              href="https://www.instagram.com/tu_estilista/" // Reemplaza con tu Instagram
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-[#7A7A7A] hover:text-[#D4AF37] transition-colors duration-300"
            >
              <Instagram className="w-8 h-8" />
            </a>
            <a
              href="https://www.facebook.com/tu_estilista/" // Reemplaza con tu Facebook
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-[#7A7A7A] hover:text-[#D4AF37] transition-colors duration-300"
            >
              <FaFacebook className="w-8 h-8" />
            </a>
            <a
              href="https://www.tiktok.com/@tu_usuario" // Reemplaza con tu enlace real
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="text-[#7A7A7A] hover:text-[#D4AF37] transition-colors duration-300"
            >
              <FaTiktok className="w-8 h-8 text-[#7A7A7A] hover:text-[#D4AF37] transition-colors duration-300" />
            </a>
          </div>

          {/* Mapa de Ubicación */}
          <div className="w-full flex justify-center my-10 px-4">
            <iframe
              title="Ubicación Estilos, Arte y Belleza"
              // Asegúrate de que este src sea preciso para tu ubicación en Google Maps
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d510696.6794379383!2d-79.71625489340644!3d0.02903323199056968!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e2ac9006a35385f%3A0x486a5ba8546e6c1f!2sEstilos%2C%20Arte%20y%20Belleza!5e0!3m2!1ses!2sec"
              width="100%"
              height="350"
              className="rounded-lg shadow-xl max-w-4xl w-full border-2 border-[#EAEAEA]"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
          <p className="mt-4 text-sm text-[#7A7A7A]">© 2025 Estilos, Arte y Belleza. Todos los derechos reservados.</p>
        </div>
      </footer>

      {/* Modal de Reserva (simple placeholder) */}
      {showBookingModal && (
        <div className="fixed inset-0 flex items-center justify-center p-4 z-50">


          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="bg-white p-8 rounded-lg shadow-xl max-w-md w-full text-center"
          >
            <h4 className="text-2xl font-bold mb-4 text-[#333333]">¡Agenda tu Cita!</h4>
            <p className="mb-6 text-[#7A7A7A]">
              Estamos emocionados de transformarte. Para reservar tu cita, por favor contáctanos directamente por WhatsApp o explora nuestras opciones de agendamiento online.
            </p>
            <div className="flex flex-col space-y-4">
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-[#D4AF37] hover:bg-[#B8943D] text-white font-semibold px-6 py-3 rounded-full shadow-md transition-all duration-300 hover:scale-105 transform active:scale-95"
                aria-label="Agendar por WhatsApp"
              >
                <Phone className="mr-2 h-5 w-5" /> WhatsApp
              </a>
              {/* Aquí podrías integrar tu sistema de reservas online real */}
              <button
                onClick={() => toast("Muy pronto podrás agendar tu cita en línea. ¡Gracias por tu interés!")}
                className="inline-flex items-center justify-center bg-[#333333] hover:bg-[#555555] text-white font-semibold px-6 py-3 rounded-full shadow-md transition-all duration-300 hover:scale-105 transform active:scale-95"
                aria-label="Agendar Online"
              >
                <CalendarDays className=" mr-2 h-5 w-5 " /> Agendar Online

              </button>
              <button
                onClick={() => setShowBookingModal(false)}
                className="mt-4 text-[#7A7A7A] hover:text-[#333333] transition-colors duration-300"
              >
                Cerrar
              </button>
            </div>
            <Toaster position="top-center" reverseOrder={false} />
          </motion.div>
        </div>
      )}
    </div>
  );
}
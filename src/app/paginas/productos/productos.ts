import { Component, OnInit } from '@angular/core'; 
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms'; 
import { ProductosService } from '../../servicios/productos'; 
import { Producto, CategoriaProducto } from '../../modelos/producto.model'; 
import emailjs from 'emailjs-com';


enum EstadoFormulario { 
  Creando = 'CREANDO', 
  Editando = 'EDITANDO', 
  Inactivo = 'INACTIVO' 
}

@Component({ 
  selector: 'app-productos', 
  standalone: true, 
  imports: [CommonModule, FormsModule], 
  templateUrl: './productos.html', 
  styleUrls: ['./productos.css'] 
}) 
export class ProductosComponent implements OnInit { 

  productos: Producto[] = []; 
  producto: Producto = this.productoVacio(); 
  categorias = Object.values(CategoriaProducto); 

  estado: EstadoFormulario = EstadoFormulario.Inactivo;

  constructor(private productosService: ProductosService) {} 

  ngOnInit(): void { 
    this.resetFormulario(); 
    this.cargarProductos(); 
  }

  productoVacio(): Producto { 
    return { 
      nombre: '', 
      descripcion: '', 
      precio: 0, 
      categoria: CategoriaProducto.Electronica, 
      fechaCreacion: new Date().toISOString() 
    }; 
  } 

  resetFormulario() { 
    this.producto = this.productoVacio();
    this.estado = EstadoFormulario.Creando; 
  }

  async cargarProductos() { 
    this.productos = await this.productosService.obtenerProductos(); 
  } 

  editarProducto(producto: Producto) { 
    this.producto = { ...producto }; 
    this.estado = EstadoFormulario.Editando; 
  } 

  async guardarProducto() { 

    if (this.estado === EstadoFormulario.Inactivo) {
      window.alert('⚠️ No hay ninguna operación activa.');
      return;
    }

    const confirmar = this.estado === EstadoFormulario.Editando
      ? window.confirm('¿Deseas ACTUALIZAR este producto?')
      : window.confirm('¿Deseas GUARDAR este producto?');

    if (!confirmar) return;

    if (this.estado === EstadoFormulario.Creando) {
      await this.productosService.crearProducto(this.producto);
      window.alert('Producto guardado correctamente');
      this.enviarCorreo(this.producto, 'Registro');
    }

    if (this.estado === EstadoFormulario.Editando && this.producto.id) {
      await this.productosService.actualizarProducto(this.producto.id, this.producto);
      window.alert('Producto actualizado correctamente');
      this.enviarCorreo(this.producto, 'Actualización');
    }

    this.estado = EstadoFormulario.Inactivo;
    this.resetFormulario();
    await this.cargarProductos();
  } 

  async eliminarProducto(id?: string) { 
    if (!id) return; 
    await this.productosService.eliminarProducto(id); 
    this.cargarProductos(); 
  } 

  cancelar() { 
    if (this.estado === EstadoFormulario.Inactivo) return;
    this.resetFormulario();
  } 

  // EMAILJS
  enviarCorreo(producto: Producto, accion: string) {
    emailjs.send(
  'service_59hfut3',
  'template_lw822pq',
  {
    nombre: producto.nombre,
    precio: producto.precio,
    categoria: producto.categoria,
    accion: accion,
    title: producto.nombre // 🔥 AGREGA ESTO
  },
  'XqMjhyvRcc80chWBy'
);
  }

contactarPorWhatsapp(producto: Producto) {
  const telefono = '5214622916549'; // 🔥 cambia por tu número real

  const mensaje = `Hola, me interesa este producto:

Producto: ${producto.nombre}
Precio: $${producto.precio}
Categoría: ${producto.categoria}`;

  const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, '_blank');
}



compartirFacebook(producto: Producto) {

  const userId = '100088668650378';

  const mensaje = `Hola, me interesa este producto:

Producto: ${producto.nombre}
Precio: $${producto.precio}
Categoría: ${producto.categoria}`;

  const url = `https://m.me/${userId}?text=${encodeURIComponent(mensaje)}`;

  window.open(url, '_blank');
}






}
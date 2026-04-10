import { Component } from '@angular/core'; 
import { AuthService } from '../../servicios/auth'; 
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms'; 
import { Router, RouterLink } from '@angular/router'; 
import swal from 'sweetalert2';
import Swal from 'sweetalert2';

@Component({ 
selector: 'app-login', 
standalone: true, 
imports: [CommonModule, FormsModule, RouterLink], 
templateUrl: './login.html', 
styleUrls: ['./login.css'] 
}) 
export class LoginComponent { 
  correo: string = ''; 
password: string = ''; 
cargando: boolean = false; 
mensajeError: string = ''; 
mensajeExito: string = ''; 
constructor(private auth: AuthService, private router: Router) {} 
async iniciar() { 
this.mensajeError = ''; 
this.mensajeExito = ''; 
this.cargando = true; 
try { 
await this.auth.iniciarSesion(this.correo, this.password); 
this.mensajeExito = "Inicio de sesión exitoso "; 
setTimeout(() => { 
this.router.navigate(['/inicio']); 
}, 800); 
} catch (error: any) {

  Swal.fire({
    icon: 'error',
    title: 'Error',
    text: 'Credenciales incorrectas',
    confirmButtonText: 'Intentar de nuevo'
  });


}
this.cargando = false; 
}}
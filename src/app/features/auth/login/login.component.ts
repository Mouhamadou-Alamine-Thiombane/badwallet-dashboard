import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../core/services';
import { UserStore } from '../../../core/state';
import { UserRole } from '../../../core/models';
import { phoneValidator } from '../../../shared/validators';
import { ButtonComponent } from '../../../shared/components';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonComponent],
  templateUrl: './login.component.html',
  styleUrls: [ './login.component.css'],
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly userStore = inject(UserStore);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly role = signal<UserRole>('client');
  readonly submitting = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly clientForm = this.fb.group({
    phone: ['', [Validators.required, phoneValidator()]],
  });

  readonly agentForm = this.fb.group({
    agentId: ['', [Validators.required, Validators.minLength(3)]],
  });

  selectRole(role: UserRole): void {
    this.role.set(role);
    this.errorMessage.set(null);
  }

  submit(): void {
    this.errorMessage.set(null);

    if (this.role() === 'client') {
      if (this.clientForm.invalid) {
        this.clientForm.markAllAsTouched();
        return;
      }
      const phone = this.clientForm.value.phone!.trim();
      this.submitting.set(true);
      this.auth.loginAsClient(phone).subscribe({
        next: (user) => this.onLoginSuccess(user, '/client/dashboard'),
        error: (err) => this.onLoginError(err),
      });
    } else {
      if (this.agentForm.invalid) {
        this.agentForm.markAllAsTouched();
        return;
      }
      const agentId = this.agentForm.value.agentId!.trim();
      this.submitting.set(true);
      this.auth.loginAsAgent(agentId).subscribe({
        next: (user) => this.onLoginSuccess(user, '/agent/wallets'),
        error: (err) => this.onLoginError(err),
      });
    }
  }

  private onLoginSuccess(user: { phone: string; role: UserRole; email?: string; walletCode?: string; token: string }, fallbackUrl: string): void {
    this.userStore.setUser(user);
    this.submitting.set(false);
    const redirectTo = this.route.snapshot.queryParamMap.get('redirectTo');
    this.router.navigateByUrl(redirectTo || fallbackUrl);
  }

  private onLoginError(err: unknown): void {
    this.submitting.set(false);
    this.errorMessage.set(
      err instanceof Error ? err.message : "Numéro de téléphone introuvable. Vérifiez qu'un portefeuille existe."
    );
  }
}

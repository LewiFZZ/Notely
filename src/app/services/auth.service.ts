import { environment } from './../../../env/environment';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private firebaseApp = initializeApp(environment.firebase);
  private auth = getAuth(this.firebaseApp);

  constructor(private http: HttpClient){}

  // Google Auth
  googleSignIn(onSuccess?: (res: any) => void, onError?: (err: any) => void): void {
    const provider = new GoogleAuthProvider();
    signInWithPopup(this.auth, provider)
      .then(result => result.user.getIdToken())
      .then(idToken => {
        this.http.post(environment.localAPI+'/users/me', { idToken }).subscribe({
          next: res => onSuccess && onSuccess(res),
          error: err => onError && onError(err)
        });
      })
      .catch(err => onError && onError(err));
  }

  // Email & Password Auth
  signInWithEmail(email: string, password: string, onSuccess?: (res: any) => void, onError?: (err: any) => void): void {
    signInWithEmailAndPassword(this.auth, email, password)
      .then(credential => credential.user.getIdToken())
      .then(idToken => {
        this.http.post(environment.localAPI+'/users/me', { idToken }).subscribe({
          next: res => onSuccess && onSuccess(res),
          error: err => onError && onError(err)
        });
      })
      .catch(err => onError && onError(err));
  }

  // Sign out
  signOut(onSuccess?: () => void, onError?: (err: any) => void): void {
    this.auth.signOut()
      .then(() => onSuccess && onSuccess())
      .catch(err => onError && onError(err));
  }


}

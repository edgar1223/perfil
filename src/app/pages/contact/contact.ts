import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.html',
  styleUrls: ['./contact.scss'],
})
export class Contact {
  readonly email = 'dgr36877@gmail.com';
  readonly cvUrl = '/CV_Edgar Jimenez Jijon.pdf';
  readonly cvFileName = 'CV_Edgar_Jimenez_Jijon.pdf';
  readonly githubUrl = 'https://github.com/edgar1223';
  readonly linkedinUrl =
    'https://www.linkedin.com/in/edgar-david-jim%C3%A9nez-jij%C3%B3n-4290a71b9/';

  downloadCV(): void {
    const link = document.createElement('a');
    link.href = this.cvUrl;
    link.download = this.cvFileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
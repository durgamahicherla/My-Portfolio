import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './navbar/navbar.component';
import { HeroComponent } from './hero/hero.component';
import { SkillsComponent } from './skills/skills.component';
import { ProjectsComponent } from './projects/projects.component';
import { ContactComponent } from './contact/contact.component';
import { EducationComponent } from './education/education.component';
import { CertificationsComponent } from './certifications/certifications.component';
import { RevealDirective } from './reveal.directive';
import { TiltDirective } from './tilt.directive';
import { MagneticDirective } from './magnetic.directive';
import { ScrambleDirective } from './scramble.directive';
import { CursorDirective } from './cursor.directive';
import { BackgroundComponent } from './background/background.component';
import { SpotlightDirective } from './spotlight.directive';
import { AboutComponent } from './about/about.component';
import { CountUpDirective } from './count-up.directive';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    HeroComponent,
    SkillsComponent,
    ProjectsComponent,
    ContactComponent,
    EducationComponent,
    CertificationsComponent,
    RevealDirective,
    TiltDirective,
    MagneticDirective,
    ScrambleDirective,
    CursorDirective,
    BackgroundComponent,
    SpotlightDirective,
    AboutComponent,
    CountUpDirective,
    
  ],
  imports: [
    BrowserModule,ReactiveFormsModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

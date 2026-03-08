import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Fournisseur } from '../../models/fournisseur.model';
import { FournisseurService } from '../../services/fournisseur.service';

declare var bootstrap: any;

@Component({
  selector: 'app-fournisseurs',
  templateUrl: './fournisseurs.component.html'
})
export class FournisseursComponent implements OnInit {
  fournisseurs: Fournisseur[] = [];
  filtered: Fournisseur[] = [];
  form!: FormGroup;
  isEdit = false;
  currentId?: number;
  search = '';

  @ViewChild('fModal') fModalRef!: ElementRef;
  private fModal!: any;

  constructor(private fb: FormBuilder, private service: FournisseurService) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      nom: ['', Validators.required],
      telephone: [''],
      adresse: [''],
      email: ['', Validators.email]
    });
    this.load();
  }

  ngAfterViewInit(): void {
    this.fModal = new bootstrap.Modal(this.fModalRef.nativeElement);
  }

  load(): void {
    this.service.getAll().subscribe(data => {
      this.fournisseurs = data;
      this.applyFilter();
    });
  }

  applyFilter(): void {
    const q = this.search.trim().toLowerCase();
    this.filtered = !q
      ? [...this.fournisseurs]
      : this.fournisseurs.filter(f =>
          (f.nom ?? '').toLowerCase().includes(q) ||
          (f.email ?? '').toLowerCase().includes(q) ||
          (f.telephone ?? '').toLowerCase().includes(q)
        );
  }

  openCreate(): void {
    this.isEdit = false;
    this.currentId = undefined;
    this.form.reset();
    this.fModal.show();
  }

  openEdit(f: Fournisseur): void {
    this.isEdit = true;
    this.currentId = f.id;
    this.form.patchValue(f);
    this.fModal.show();
  }

  save(): void {
    if (this.form.invalid) return;
    const payload = this.form.value as Fournisseur;

    if (this.isEdit && this.currentId) {
      this.service.update(this.currentId, payload).subscribe(() => {
        this.fModal.hide();
        this.load();
      });
    } else {
      this.service.create(payload).subscribe(() => {
        this.fModal.hide();
        this.load();
      });
    }
  }

  remove(id?: number): void {
    if (!id) return;
    if (!confirm('Confirmer la suppression ?')) return;
    this.service.delete(id).subscribe(() => this.load());
  }
}

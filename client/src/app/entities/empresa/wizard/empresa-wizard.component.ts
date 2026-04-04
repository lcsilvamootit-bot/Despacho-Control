import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Observable, lastValueFrom } from 'rxjs';
import { finalize } from 'rxjs/operators';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormGroup, FormBuilder, Validators, FormArray } from '@angular/forms';

import SharedModule from 'app/shared/shared.module';
import { IEmpresa } from '../empresa.model';
import { EmpresaService } from '../service/empresa.service';
import { EmpresaFormService } from '../update/empresa-form.service';
import { EnderecoFormService } from 'app/entities/endereco/update/endereco-form.service';
import { ContatoFormService } from 'app/entities/contato/update/contato-form.service';
import { DiretorFormService } from 'app/entities/diretor/update/diretor-form.service';
import { RepresentanteFormService } from 'app/entities/representante/update/representante-form.service';
import { EmpresaProdutoFormService } from 'app/entities/empresa-produto/update/empresa-produto-form.service';
import { LicencaFormService } from 'app/entities/licenca/update/licenca-form.service';
import { EmpresaCnaeFormService } from '../update/empresa-cnae-form.service';
import { CnaeIbgeService, ICnaeIbge } from '../update/cnae-ibge.service';
import { ProdutoControladoService } from 'app/entities/produto-controlado/service/produto-controlado.service';
import { IProdutoControlado } from 'app/entities/produto-controlado/produto-controlado.model';
import { PastaService } from 'app/entities/pasta/service/pasta.service';
import { IPasta } from 'app/entities/pasta/pasta.model';
import { TipoEndereco } from 'app/entities/enumerations/tipo-endereco.model';
import { TipoContato } from 'app/entities/enumerations/tipo-contato.model';
import { StatusEmpresa } from 'app/entities/enumerations/status-empresa.model';
import { OrgaoEmissor } from 'app/entities/enumerations/orgao-emissor.model';
import { TipoOperacao } from 'app/entities/enumerations/tipo-operacao.model';
import { StatusLicenca } from 'app/entities/enumerations/status-licenca.model';
import { PorteEmpresa } from 'app/entities/enumerations/porte-empresa.model';
import { CategoriaEmpresa } from 'app/entities/enumerations/categoria-empresa.model';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';

import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { library } from '@fortawesome/fontawesome-svg-core';
import {
  faMapMarkerAlt,
  faPlus,
  faTrash,
  faAddressBook,
  faTools,
  faSpinner,
  faSave,
  faArrowLeft,
  faArrowRight,
  faUsers,
  faExclamationTriangle,
  faCheckCircle,
  faSync,
  faBoxes,
  faIdCard,
  faBuilding,
  faUsersCog,
  faClipboardCheck,
  faChartLine,
} from '@fortawesome/free-solid-svg-icons';

// Add icons to the library
library.add(
  faMapMarkerAlt,
  faPlus,
  faTrash,
  faAddressBook,
  faTools,
  faSpinner,
  faSave,
  faArrowLeft,
  faArrowRight,
  faUsers,
  faExclamationTriangle,
  faCheckCircle,
  faSync,
  faBoxes,
  faIdCard,
  faBuilding,
  faUsersCog,
  faClipboardCheck,
  faChartLine,
);

@Component({
  selector: 'jhi-empresa-wizard',
  templateUrl: './empresa-wizard.component.html',
  styleUrl: './empresa-wizard.component.scss',
  standalone: true,
  imports: [CommonModule, SharedModule, FormsModule, ReactiveFormsModule, NgxMaskDirective, RouterModule],
  providers: [
    provideNgxMask({
      patterns: {
        X: {
          pattern: new RegExp('[0-9A-HJKLMNPRSTUVWXY]'),
          symbol: 'X',
        },
        '0': {
          pattern: new RegExp('[0-9]'),
          symbol: '0',
        },
      },
    }),
  ],
})
export class EmpresaWizardComponent implements OnInit {
  isSaving = signal(false);
  faBuilding = faBuilding;
  faMapMarkerAlt = faMapMarkerAlt;
  faUsersCog = faUsersCog;
  faBoxes = faBoxes;
  faClipboardCheck = faClipboardCheck;
  faPlus = faPlus;
  faTrash = faTrash;
  faSave = faSave;
  faSync = faSync;
  faCheckCircle = faCheckCircle;
  faArrowLeft = faArrowLeft;
  faArrowRight = faArrowRight;
  faAddressBook = faAddressBook;
  faUsers = faUsers;
  faIdCard = faIdCard;
  faExclamationTriangle = faExclamationTriangle;
  faChartLine = faChartLine;

  currentStep = signal(1);
  totalSteps = 5;
  empresa: IEmpresa | null = null;
  isViewMode = signal(false);

  // Enum values for selects
  readonly tipoEnderecoValues = Object.keys(TipoEndereco);
  readonly tipoContatoValues = Object.keys(TipoContato);
  readonly statusEmpresaValues = Object.keys(StatusEmpresa);
  readonly orgaoEmissorValues = Object.keys(OrgaoEmissor);
  readonly tipoOperacaoValues = Object.keys(TipoOperacao);
  readonly statusLicencaValues = Object.keys(StatusLicenca);
  readonly porteEmpresaValues = Object.keys(PorteEmpresa);
  readonly categoriaEmpresaValues = Object.keys(CategoriaEmpresa);

  produtosControlados: IProdutoControlado[] = [];

  protected empresaService = inject(EmpresaService);
  protected empresaFormService = inject(EmpresaFormService);
  protected enderecoFormService = inject(EnderecoFormService);
  protected contatoFormService = inject(ContatoFormService);
  protected diretorFormService = inject(DiretorFormService);
  protected representanteFormService = inject(RepresentanteFormService);
  protected empresaProdutoFormService = inject(EmpresaProdutoFormService);
  protected licencaFormService = inject(LicencaFormService);
  protected empresaCnaeFormService = inject(EmpresaCnaeFormService);
  protected cnaeIbgeService = inject(CnaeIbgeService);
  protected pastaService = inject(PastaService);
  protected produtoControladoService = inject(ProdutoControladoService);
  protected activatedRoute = inject(ActivatedRoute);
  protected router = inject(Router);
  protected fb = inject(FormBuilder);
  protected http = inject(HttpClient);

  atividadesFiltradas = signal<ICnaeIbge[]>([]);
  isSearchingAtividades = signal(false);
  isSearchingPrimario = signal(false);
  atividadesPrimariasFiltradas = signal<ICnaeIbge[]>([]);

  isPastaValid = signal<boolean | null>(null);
  pastaErrorMessage = signal<string | null>(null);
  isCheckingPasta = signal(false);
  pastaEncontrada: IPasta | null = null;

  wizardForm: FormGroup = this.fb.group({
    step1: this.fb.group({
      ...this.empresaFormService.createEmpresaFormGroup().controls,
      cnaes: this.fb.array([]),
      pastaNumero: [null],
    }),
    step2: this.fb.group({
      enderecos: this.fb.array([]),
      contatos: this.fb.array([]),
    }),
    step3: this.fb.group({
      diretores: this.fb.array([]),
      representantes: this.fb.array([]),
    }),
    step4: this.fb.group({
      empresaProdutos: this.fb.array([]),
      licencas: this.fb.array([]),
    }),
  });

  ngOnInit(): void {
    this.loadProdutos();
    this.isViewMode.set(this.activatedRoute.snapshot.url.some(segment => segment.path === 'view'));

    this.activatedRoute.data.subscribe(({ empresa }) => {
      this.empresa = empresa;
      if (empresa) {
        this.updateForm(empresa);
        if (this.isViewMode()) {
          this.wizardForm.disable();
        }
      } else {
        this.addEndereco();
        this.addContato();
        this.addDiretor();
        this.addRepresentante();
        this.addLicenca();
        this.addCnae();
      }
    });
  }

  get enderecos(): FormArray {
    return this.wizardForm.get('step2.enderecos') as FormArray;
  }

  get contatos(): FormArray {
    return this.wizardForm.get('step2.contatos') as FormArray;
  }

  get diretores(): FormArray {
    return this.wizardForm.get('step3.diretores') as FormArray;
  }

  get representantes(): FormArray {
    return this.wizardForm.get('step3.representantes') as FormArray;
  }

  get empresaProdutos(): FormArray {
    return this.wizardForm.get('step4.empresaProdutos') as FormArray;
  }

  get licencas(): FormArray {
    return this.wizardForm.get('step4.licencas') as FormArray;
  }

  get cnaes(): FormArray {
    return this.wizardForm.get('step1.cnaes') as FormArray;
  }

  addEndereco(): void {
    this.enderecos.push(this.enderecoFormService.createEnderecoFormGroup());
  }

  removeEndereco(index: number): void {
    this.enderecos.removeAt(index);
  }

  addContato(): void {
    this.contatos.push(this.contatoFormService.createContatoFormGroup());
  }

  removeContato(index: number): void {
    this.contatos.removeAt(index);
  }

  addDiretor(): void {
    this.diretores.push(this.diretorFormService.createDiretorFormGroup());
  }

  removeDiretor(index: number): void {
    this.diretores.removeAt(index);
  }

  addRepresentante(): void {
    this.representantes.push(this.representanteFormService.createRepresentanteFormGroup());
  }

  removeRepresentante(index: number): void {
    this.representantes.removeAt(index);
  }

  addEmpresaProduto(): void {
    this.empresaProdutos.push(this.empresaProdutoFormService.createEmpresaProdutoFormGroup());
  }

  removeEmpresaProduto(index: number): void {
    this.empresaProdutos.removeAt(index);
  }

  addLicenca(): void {
    this.licencas.push(this.licencaFormService.createLicencaFormGroup());
  }

  removeLicenca(index: number): void {
    this.licencas.removeAt(index);
  }

  addCnae(): void {
    this.cnaes.push(this.empresaCnaeFormService.createEmpresaCnaeFormGroup());
  }

  removeCnae(index: number): void {
    this.cnaes.removeAt(index);
  }

  searchCep(index: number): void {
    const enderecoGroup = this.enderecos.at(index) as FormGroup;
    const cep = enderecoGroup.get('cep')?.value?.replace(/\D/g, '');

    if (cep && cep.length === 8) {
      this.http.get<any>(`https://viacep.com.br/ws/${cep}/json/`).subscribe(dados => {
        if (!dados.erro) {
          enderecoGroup.patchValue({
            logradouro: dados.logradouro,
            bairro: dados.bairro,
            cidade: dados.localidade,
            uf: dados.uf,
          });
        }
      });
    }
  }

  checkPasta(): void {
    const numeroStr = this.wizardForm.get('step1.pastaNumero')?.value;
    if (!numeroStr) {
      this.isPastaValid.set(true); // Valid because it will be auto-generated
      this.pastaErrorMessage.set('Nº será gerado automaticamente.');
      this.pastaEncontrada = null;
      return;
    }
    const numero = Number(numeroStr);

    this.isCheckingPasta.set(true);
    // Enviamos o ID da empresa atual para ignorá-la na checagem de "em uso"
    this.pastaService.checkAvailability(numero, this.empresa?.id).subscribe({
      next: res => {
        this.isCheckingPasta.set(false);
        const result = res.body as any;
        if (result) {
          if (result.inUse) {
            this.isPastaValid.set(false);
            this.pastaErrorMessage.set('Esta pasta já está sendo usada por outra empresa.');
            this.pastaEncontrada = null;
          } else {
            this.isPastaValid.set(true);
            this.pastaEncontrada = result.pasta || null;
            if (this.pastaEncontrada) {
              this.pastaErrorMessage.set('Pasta encontrada e disponível.');
            } else {
              this.pastaErrorMessage.set('Pasta disponível (será criada).');
            }
          }
        }
      },
      error: () => {
        this.isCheckingPasta.set(false);
        this.isPastaValid.set(false);
        this.pastaErrorMessage.set('Erro ao verificar disponibilidade da pasta.');
      },
    });
  }

  onSearchAtividade(event: any): void {
    const termo = event.target.value;
    if (termo && termo.length >= 3) {
      this.isSearchingAtividades.set(true);
      this.cnaeIbgeService.buscarPorTermo(termo).subscribe({
        next: list => {
          this.atividadesFiltradas.set(list);
          this.isSearchingAtividades.set(false);
        },
        error: () => this.isSearchingAtividades.set(false),
      });
    } else {
      this.atividadesFiltradas.set([]);
    }
  }

  onSearchPrimario(event: any): void {
    const termo = event.target.value;
    if (termo && termo.length >= 3) {
      this.isSearchingPrimario.set(true);
      this.cnaeIbgeService.buscarPorTermo(termo).subscribe({
        next: list => {
          this.atividadesPrimariasFiltradas.set(list);
          this.isSearchingPrimario.set(false);
        },
        error: () => this.isSearchingPrimario.set(false),
      });
    } else {
      this.atividadesPrimariasFiltradas.set([]);
    }
  }

  selecionarPrimario(atividade: ICnaeIbge): void {
    this.wizardForm.get('step1')?.patchValue({
      cnaePrimario: atividade.id,
      cnaePrimarioDescricao: atividade.descricao,
    });
    this.atividadesPrimariasFiltradas.set([]);
  }

  selecionarAtividade(atividade: ICnaeIbge): void {
    this.addCnae();
    const lastIndex = this.cnaes.length - 1;
    this.cnaes.at(lastIndex).patchValue({
      codigoCnae: atividade.id,
      descricaoCnae: atividade.descricao,
    });
    this.atividadesFiltradas.set([]);
  }

  loadProdutos(): void {
    this.produtoControladoService.query().subscribe(res => {
      this.produtosControlados = res.body ?? [];
    });
  }

  compareProduto(o1: IProdutoControlado | null, o2: IProdutoControlado | null): boolean {
    return o1 && o2 ? o1.id === o2.id : o1 === o2;
  }

  nextStep(): void {
    if (this.currentStep() < this.totalSteps) {
      this.currentStep.update(s => s + 1);
    }
  }

  prevStep(): void {
    if (this.currentStep() > 1) {
      this.currentStep.update(s => s - 1);
    }
  }

  goToStep(step: number): void {
    if (step >= 1 && step <= this.totalSteps) {
      this.currentStep.set(step);
    }
  }

  async save(): Promise<void> {
    this.isSaving.set(true);

    try {
      let pastaToLink: IPasta | null = null;
      const numeroStr = this.wizardForm.get('step1.pastaNumero')?.value;
      const isEditing = !!(this.empresa?.id);

      if (numeroStr) {
        const numero = Number(numeroStr);
        if (this.pastaEncontrada) {
          pastaToLink = this.pastaEncontrada;
        } else {
          // Create new pasta with this number
          const res = await lastValueFrom(this.pastaService.create({ id: null, numero }));
          pastaToLink = res.body;
        }
      } else if (isEditing && this.empresa?.pasta) {
        // Editing with no pasta number change — keep existing pasta
        pastaToLink = this.empresa.pasta;
      } else {
        // Create new pasta with automatic number
        const res = await lastValueFrom(this.pastaService.create({ id: null }));
        pastaToLink = res.body;
      }

      const step1Values = this.wizardForm.get('step1')?.value;
      const empresaBase = this.empresaFormService.getEmpresa(this.wizardForm.get('step1') as any);

      // Aggregating related entities
      const empresaFinal = {
        ...empresaBase,
        cnaePrimario: step1Values.cnaePrimario,
        cnaePrimarioDescricao: step1Values.cnaePrimarioDescricao,
        pasta: pastaToLink,
        enderecos: this.enderecos.getRawValue(),
        contatos: this.contatos.getRawValue(),
        diretores: this.diretores.getRawValue(),
        representantes: this.representantes.getRawValue(),
        empresaProdutos: this.empresaProdutos.getRawValue(),
        licencas: this.licencas.getRawValue(),
        cnaes: this.cnaes.getRawValue(),
      } as any;

      if (empresaFinal.id !== null && empresaFinal.id !== undefined) {
        this.subscribeToSaveResponse(this.empresaService.update(empresaFinal));
      } else {
        this.subscribeToSaveResponse(this.empresaService.create(empresaFinal));
      }
    } catch (error) {
      this.isSaving.set(false);
      // Handle error (e.g., show notification)
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IEmpresa>>): void {
    result.pipe(finalize(() => this.isSaving.set(false))).subscribe({
      next: () => this.onSaveSuccess(),
      error: () => this.onSaveError(),
    });
  }

  protected onSaveSuccess(): void {
    this.router.navigate(['/empresa']);
  }

  protected onSaveError(): void {
    // Handle error UI
  }

  protected updateForm(empresa: IEmpresa): void {
    this.empresa = empresa;
    this.empresaFormService.resetForm(this.wizardForm.get('step1') as any, empresa);

    if (empresa.pasta) {
      this.wizardForm.get('step1.pastaNumero')?.setValue(empresa.pasta.numero);
      this.isPastaValid.set(true);
      this.pastaEncontrada = empresa.pasta;
    }

    // Populate relations if editing
    if (empresa.enderecos) {
      empresa.enderecos.forEach(e => this.enderecos.push(this.enderecoFormService.createEnderecoFormGroup(e)));
    }
    if (empresa.contatos) {
      empresa.contatos.forEach(c => this.contatos.push(this.contatoFormService.createContatoFormGroup(c)));
    }
    if (empresa.diretores) {
      empresa.diretores.forEach(d => this.diretores.push(this.diretorFormService.createDiretorFormGroup(d)));
    }
    if (empresa.representantes) {
      empresa.representantes.forEach(r => this.representantes.push(this.representanteFormService.createRepresentanteFormGroup(r)));
    }
    if (empresa.empresaProdutos) {
      empresa.empresaProdutos.forEach(ep => this.empresaProdutos.push(this.empresaProdutoFormService.createEmpresaProdutoFormGroup(ep)));
    }
    if (empresa.licencas) {
      empresa.licencas.forEach(l => this.licencas.push(this.licencaFormService.createLicencaFormGroup(l)));
    }
    if (empresa.cnaes) {
      empresa.cnaes.forEach(c => this.cnaes.push(this.empresaCnaeFormService.createEmpresaCnaeFormGroup(c)));
    }
  }
}

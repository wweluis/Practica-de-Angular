import { Component, Input } from '@angular/core';
import { Company } from '../../models/company';

@Component({
  selector: 'company-view',
    standalone:true,
  imports: [],
  templateUrl: './company-view.html',
})
export class CompanyView {
  @Input()  company:Company={name:'',fiscalNumber:0};

}

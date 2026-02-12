import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Account } from '../../models/account';
import { AccountService } from '../../services/accountService';

@Component({
  selector: 'app-account-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './account-list.html',
  styles: ``,
})
export class AccountList implements OnInit {


  accounts: Account[] = [];
  constructor(private accountService: AccountService) {}

  ngOnInit(): void {
  this.accountService.getAllAccounts().subscribe(data => {
    console.log("DATA:", data);
    this.accounts = data;
  });
}
}



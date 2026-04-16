import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BankingService } from './services/banking.service';
import { Account } from './models/account.model';
import { Transaction } from './models/transaction.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  accounts: Account[] = [];
  transactions: Transaction[] = [];
  selectedAccountId: number | null = null;
  depositAmount = 0;
  withdrawAmount = 0;
  transferAmount = 0;
  transferTargetId: number | null = null;
  message = '';

  constructor(private bankingService: BankingService) {}

  ngOnInit() {
    this.loadAccounts();
    this.loadTransactions();
  }

  loadAccounts() {
    this.bankingService.getAccounts().subscribe(accounts => {
      this.accounts = accounts;
      if (accounts.length && !this.selectedAccountId) {
        this.selectedAccountId = accounts[0].id;
        this.transferTargetId = accounts.length > 1 ? accounts[1].id : accounts[0].id;
      }
    });
  }

  loadTransactions() {
    this.bankingService.getTransactions().subscribe(transactions => {
      this.transactions = transactions.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    });
  }

  deposit() {
    if (!this.selectedAccountId || this.depositAmount <= 0) {
      return;
    }
    this.bankingService.deposit(this.selectedAccountId, this.depositAmount).subscribe(() => {
      this.message = 'Deposit completed';
      this.refresh();
    }, this.handleError.bind(this));
  }

  withdraw() {
    if (!this.selectedAccountId || this.withdrawAmount <= 0) {
      return;
    }
    this.bankingService.withdraw(this.selectedAccountId, this.withdrawAmount).subscribe(() => {
      this.message = 'Withdrawal completed';
      this.refresh();
    }, this.handleError.bind(this));
  }

  transfer() {
    if (!this.selectedAccountId || !this.transferTargetId || this.transferAmount <= 0) {
      return;
    }
    this.bankingService.transfer(this.selectedAccountId, this.transferTargetId, this.transferAmount).subscribe(() => {
      this.message = 'Transfer completed';
      this.refresh();
    }, this.handleError.bind(this));
  }

  refresh() {
    this.depositAmount = 0;
    this.withdrawAmount = 0;
    this.transferAmount = 0;
    this.loadAccounts();
    this.loadTransactions();
  }

  private handleError(error: any) {
    this.message = error?.error?.message || 'An error occurred';
  }
}

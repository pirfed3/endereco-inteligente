/**
 * script.js — Validações e formatação automática
 * Projeto: endereco-inteligente | Sprint 01
 * Feature: Criar página endereco.html com formulário e validações
 */

"use strict";

// ── Referências dos campos ──────────────────────────────────────────────────
const form        = document.getElementById("formEndereco");
const inputCEP    = document.getElementById("cep");
const inputLogr   = document.getElementById("logradouro");
const inputNum    = document.getElementById("numero");
const inputUF     = document.getElementById("uf");
const inputComp   = document.getElementById("complemento");

// ── Máscara automática do CEP (00000-000) ──────────────────────────────────
inputCEP.addEventListener("input", () => {
  // Remove tudo que não for dígito
  let valor = inputCEP.value.replace(/\D/g, "");

  // Aplica máscara com regex de grupos de captura: (XXXXX)(XXX)
  const match = valor.match(/^(\d{0,5})(\d{0,3})$/);
  if (match) {
    valor = match[2]
      ? `${match[1]}-${match[2]}`
      : match[1];
  }

  inputCEP.value = valor;
});

// ── Conversão automática para maiúsculo no campo UF ───────────────────────
inputUF.addEventListener("input", () => {
  inputUF.value = inputUF.value.toUpperCase();
});

// ── Utilitário: marcar/desmarcar erro visual no input ─────────────────────
function marcarErro(input) {
  input.classList.add("error");
  input.focus();
}

function limparErros() {
  [inputCEP, inputLogr, inputNum, inputUF].forEach((el) =>
    el.classList.remove("error")
  );
}

// ── Validações ─────────────────────────────────────────────────────────────
function validarCEP(valor) {
  // Regex com grupos de captura: 5 dígitos, hífen, 3 dígitos
  const regex = /^(\d{5})-(\d{3})$/;
  return regex.test(valor);
}

function validarLogradouro(valor) {
  return valor.trim().length >= 5;
}

function validarNumero(valor) {
  // Apenas dígitos numéricos
  return /^\d+$/.test(valor.trim());
}

function validarUF(valor) {
  // Exatamente 2 letras maiúsculas
  return /^[A-Z]{2}$/.test(valor.trim());
}

// ── Submit ─────────────────────────────────────────────────────────────────
form.addEventListener("submit", (event) => {
  event.preventDefault();
  limparErros();

  const cep   = inputCEP.value.trim();
  const logr  = inputLogr.value.trim();
  const num   = inputNum.value.trim();
  const uf    = inputUF.value.trim();

  // Valida CEP
  if (!cep) {
    marcarErro(inputCEP);
    alert("O campo CEP é obrigatório.");
    return;
  }
  if (!validarCEP(cep)) {
    marcarErro(inputCEP);
    alert("CEP inválido. Use o formato 00000-000.");
    return;
  }

  // Valida Logradouro
  if (!logr) {
    marcarErro(inputLogr);
    alert("O campo Logradouro é obrigatório.");
    return;
  }
  if (!validarLogradouro(logr)) {
    marcarErro(inputLogr);
    alert("Logradouro deve ter no mínimo 5 caracteres.");
    return;
  }

  // Valida Número
  if (!num) {
    marcarErro(inputNum);
    alert("O campo Número é obrigatório.");
    return;
  }
  if (!validarNumero(num)) {
    marcarErro(inputNum);
    alert("Número deve conter apenas dígitos.");
    return;
  }

  // Valida UF
  if (!uf) {
    marcarErro(inputUF);
    alert("O campo UF é obrigatório.");
    return;
  }
  if (!validarUF(uf)) {
    marcarErro(inputUF);
    alert("UF deve conter exatamente 2 letras maiúsculas (ex: SP, RJ).");
    return;
  }

  // Tudo válido
  alert("Endereço cadastrado com sucesso");
  form.reset();
});

export class Controle {
  constructor(
    private _nota1: number,
    private _nota2: number,
    private _nota3: number,
    private _nota4: number,
    private _media: number
  ) {}

  public get pnota(): number {
    return this._nota1;
  }

  public set pnota(pnota: number) {
    this._nota1 = pnota;
  }

  public get snota(): number {
    return this._nota2;
  }

  public set snota(snota: number) {
    this._nota2 = snota;
  }

  public get tnota(): number {
    return this._nota3;
  }

  public set tnota(tnota: number) {
    this._nota3 = tnota;
  }

  public get qnota(): number {
    return this._nota4;
  }

  public set qnota(qnota: number) {
    this._nota4 = qnota;
  }

  public get media(): number {
    return this._media;
  }

  public set media(media: number) {
    this._media = media;
  }

  avaliacao(pnota: number, snota: number, tnota: number, qnota: number): void {
    this.media = (pnota + snota + tnota + qnota) / 4;
    if (this.media >= 60) {
      console.log(`✅ Aprovado com média de ${this.media}`);
    } else {
      console.log(`❌ Reprovado com média de ${this.media}`);
    }
  }
}
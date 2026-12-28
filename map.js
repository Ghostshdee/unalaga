/* ═══════════════════════════════════════════════════════════════════
   Уналага.мн — map.js
   Чиглэлийн газрын зураг (2026-12-20): хиймэл дагуулын хавтан (NASA), жолоочийн
   чиглэл жинхэнэ замаар (OpenStreetMap), томруулж чирнэ. Удаан сүлжээнд схем хэвээр.
   Өгөгдлийн хэсэг (collectRoutes …) зурагнаас хамаарахгүй — тест vm-д ажиллана.
   db.js, app.js-ийн ДАРАА ачаална (AIMAGS, el).
   ═══════════════════════════════════════════════════════════════════ */

/* Аймгийн төвийн ойролцоо уртраг, өргөрөг (схемд хангалттай нарийвчлал) */
const AIMAG_LONLAT = {
  'Улаанбаатар': [106.92, 47.92], 'Архангай': [101.45, 47.47], 'Баян-Өлгий': [89.97, 48.97],
  'Баянхонгор': [100.72, 46.19], 'Булган': [103.53, 48.81], 'Говь-Алтай': [96.26, 46.37],
  'Говьсүмбэр': [108.36, 46.36], 'Дархан-Уул': [105.95, 49.49], 'Дорноговь': [110.14, 44.89],
  'Дорнод': [114.53, 48.07], 'Дундговь': [106.27, 45.76], 'Завхан': [96.85, 47.73],
  'Орхон': [104.06, 49.03], 'Өвөрхангай': [102.78, 46.26], 'Өмнөговь': [104.42, 43.57],
  'Сүхбаатар': [113.28, 46.68], 'Сэлэнгэ': [106.21, 50.23], 'Төв': [106.3, 47.2],
  'Увс': [92.07, 49.98], 'Ховд': [91.64, 48.01], 'Хөвсгөл': [100.16, 49.63], 'Хэнтий': [110.66, 47.32]
};

/* Жинхэнэ зам ба хил — нэг удаа бэлдсэн (© OpenStreetMap-ийн оролцогчид, ODbL).
   net: замын сүлжээ — a: аймгууд (эхний цэгүүд нь), n: уулзварууд (polyline),
   e: [уулзвар, уулзвар, жолоодох секунд, завсрын цэгүүд]; border: Монголын хил */
const GEO = {"net":{"a":["Улаанбаатар","Архангай","Баян-Өлгий","Баянхонгор","Булган","Говь-Алтай","Говьсүмбэр","Дархан-Уул","Дорноговь","Дорнод","Дундговь","Завхан","Орхон","Өвөрхангай","Өмнөговь","Сүхбаатар","Сэлэнгэ","Төв","Увс","Ховд","Хөвсгөл","Хэнтий"],"n":"_}f\\_hg`AdxG`yiBgh\\rf_Flhu@u}pEcer@y{u@ntn@h_mC`EqikFcc|@han@`zxAuypAib}@gvtArbl@|h`Dqme@n_wDelXgzkC`bu@~~Wjps@_`_@yv{@o`lDejdAv`iCnly@qXwot@b_tGdne@dlGms^uleDxbl@ealEacl@dalEL?jebAi|IzA?ed~@i_Fn~d@o`FJcIr[slJieFskJh_]ueBqBcAxWwd@ihDog@cjK_XnXkJxiGi|BquVevCxtRuLfeMyLils@sc@JIKE~CuDbDgExi\\{|@qLeWhnc@{jC{vdAwbB~A}@wCaKtpdBafNalJy}GipzAknCbgViq@ur[oqDqcAeNgD_@dCaB~wVajDBA?Krfp@mSeDcIiOuJoij@szCAAnz@wI`Ri\\nzLkMqiKqCq|@mUeDqgA?Sx]U@?CCB?ya@ss@fbDiDul@sOskBM}IsDvdCsQe}BmBp@ko@feAwuBp{@qBiw@c@mB}@||ZicU[eAtFc@aJyEbFm@j@SbyIuxQhuPomNuln@ubIn[g\\vqJ{jq@PISMiuk@|hfMfvQat_@EaKpDkAir@}d@c|DctDgb^w`@nxFmhAbuB_|Fr|y@gofAYuBuUgd@}xD_nCfcEoxAi{XigB}dT}jSlEcP","e":[[0,83,47,""],[0,86,661,"tAs_@jAiBWsL"],[4,45,66,""],[5,113,94,"d@lA"],[20,23,2,""],[22,20,2,""],[22,23,4,""],[24,3,21,""],[25,24,33,""],[25,117,18790,"P|Nfm@`y@|JxTdJpIbVdk@dNhfA?hNeYt_CaP~|@wLba@oIl_A}O`t@_AtRwIhTyLlp@gIrTnAbNdUvr@xKj|@|@dR{Ihu@s@z@{EgCoBzKdCxQk@lVkShi@x@fOvKhs@bG|CkA|YbB~\\vBrOC|[zHzR{@|HhAlOiHjUaEj\\nFbVlQza@|Jrm@Obg@~Cj^y@hb@vIfs@pC~D~ErTyAbWxDdb@yCjJn@bOc@fTkIph@tCbVwEnb@ElNmGvLmFrEeHlPoB|PiRvo@qCpVtDzQeA|JwGpU_dA~pBsKvYiHv]iEtgAg@h{@yCzv@{IzYG~UyBhQ{Dds@"],[26,22,4346,"rBrQ{El]wHnZwPr\\aPbD_JfTk@j]wA`MwD`IwDzCqOj]qK|f@y\\tk@oK|m@IxOhLdOvHdTKjPiDzV{@bZwCtPr@|U{Atw@"],[26,30,21781,"dIsItFs\\pF~BzA`DtDmD`Ryf@rCsNt^me@tDuDRrAtIeP`EmDxN}[lIkWhIiMjMsAtPdDvB{C\\qD~MuIpGyH|AlDpNoInP_Qz`@}JjVa_@dKiVlEwV`Sk[fC_CpQwBtAoBSoDhBQlCcGhFwElScEdOoJ~FuAnH}RhIgIjCwOjLkObOuH`SsO~Fi@{AaH^wAnReHjKqIlCqh@qAcNzFmYjQ}f@rQeSjo@sc@rI{RvRkKfVgXxU{\\dMoE|Oh@bSsL|p@ou@`H_PrH~D~t@vP~KYdX{FhIxAnM{Dff@uDfLeSb@{MnEmE"],[27,24,23005,"|LnJzMrk@jEnAvCxFxI`@`H|HtJdc@rM~XdA~c@lEvPrFuBxLNrK`a@jOzVrHbHx@M^oI`Di@rIhIbWpIvNrBdIU~EsBxAkDxD{@rEtAnBbFvA~R`DbL`StRbOfElWlQ|LhRp@vF`DpG~ZvSzKrLpKfA|EaCnCeJ`@}IcCsK`B{JrU_c@hNqJ~I|@b]}@vT`KxE_@rJtBfMmBlFnA~BoA|FdCzKuBlFl@jPt\\xJnD|QaArHzInIxEjNdDtCgAlI|DbDsArEbCt@{@lFnF~N|DvHnN`FtEbAfErFw@jF}DrCDjK`FtRdAhF~CXtE"],[27,120,17140,"iDvHqPbDqFrJuJdHeD~[oGbYaFnMd@xHy@`HkFdRdCrh@eGzRuPhJmG`KgGfTaEv[iJnJ_GKmF|DgLpAkIcC_Lx@uh@db@}ClJThgAsWn]iSrc@gOvToGvNeB~I{OdW{AhFd@|WkQ`o@eUhKmNtNgJpT{DtUoLpPkQ|CkBb_@xGx\\{@jm@y@dEgDjlA~CfLgD|YlJ`NdAfGmG~w@\\nNrE|d@rPhj@QvGnIjb@`Avs@|EdYnB~VjDdLyErO}Avj@qElG~@fM}BtKSbLeDnWc[|MgC~De@nEz@~Nk@dE_F~@uHrFeB|HeI|F_ZbDoLlQcJhGqFzKiBdL_DpF}GvEgGXiQuJy^rKw\\fFwQ[cGlBqPkDoEf@aJgGuKe[uVa^mHqGmDzFyA`PwLb\\VzJ{AjN{DzNoEpCcCvFkBjJRrHwCvCe@`Dk@d[rEdd@aInUiAnf@{Fz_@vDxn@Yld@wDhKGbH{BtHaB`UqC|HUrEmOdI_EdKsEtR{Ebe@Ir_@lFdsA"],[28,1,110,"n@S"],[28,27,52,""],[29,28,1997,"aFdPc@x[qDh]WxGvCph@sBno@aEvOuBdXv@dTcBrGfAvHeEnETzIcAlCtClXaBzHDzGbA~Ca@pNnAvEoClG"],[29,30,5561,"{D{WoE}M_a@{`@oDiHaIqc@qGeI{AcF_BmNaFcP_Fav@iE{Qmk@{x@qEwIcA_Gu]oHcCqF_LsAcPcNaAmGgBkA[gFkBR"],[30,38,4619,"wRoKcKHqEiCqAx@w@iLiOki@iAcLpAa_AcA{^x@cUtDuObHkt@uH{c@s@{\\pDuo@dAmvA"],[31,13,81,""],[31,25,11806,"jSdBnBhDvc@~eAh\\h`AvHhM`DbUbb@|ShHbe@Pze@nBn[vNla@l@j_@lLno@lZpa@rOnGxl@n_@dFrEv@nGU~ReBvLhAvDaChu@fBlTm@vFiChFiDnA{UYeFtSoP``@yN`s@sEnd@gExH}A~SkBfH`EtTkAbRlA|FEvNpAvRrDpInD~Ux@vNkAxDJjHhDxUcWhg@uUvw@sQx_@{N|c@gG`LPfNuAjRrDzHEbEaOrI@|DsWfWmKzFiTjE"],[32,31,29,""],[32,33,581,""],[34,32,1472,"pY~c@xQdL|Om@vEtDpCdI`B|@pGkB`JoIjJl@"],[34,36,6787,"sXeAkXjFkHoEyJJoXxXiE~ToEfIiE~CeBfIwEpGkEx@yEmD}B`CeIxAiMlKgb@_BsFbA{VqPuL|BkLdMaGke@_@wt@mEoHaW}PsE`@wf@kHkMQ"],[35,29,3578,"kCjJk]bi@gDvPn@pMcAbDqFrGqH~@iLfKms@`~@}AfJ_IprAyBjHyHbH@tKyCrRsJdXo@rq@jIv^gAvPAtYoG|PoCjCyC`PJlTeEl]"],[35,36,331,"rLcKtDy@"],[37,34,1546,"`c@po@|H|PjPnOfLlRpB~O"],[37,40,5743,"dGeE|JwSzFmDdUwI`VgAtRyFdKZbJyHhJwDjf@uNvc@{Qzh@ma@b\\cSbV}@"],[38,45,8904,"IiBiHlEiEPw\\nPu[fBq]lJuIo@kLoEoHd@qUwX_Gc@qQlLqO`AwL_CeC}CsSuGmNiI_KwAs@lAiJqM_EkMe@sKwCcIDyCmGuHoSrK{UkKoCHmXhHiSpSkHxB{Nd@uEeByEqYqDcEeNmFaJh@uAlDgK_G_JgBqQoM_FdB}JiEsHrAyDtCcLpQoI~AmDhD"],[39,36,4139,"yEbFyHl[yQnXqEdMqRt]cBxGaGhG{KxDcJ~GgCtKc@fTyIpXgC~WaDnLi@l`@"],[39,37,1859,"zW~h@fh@bf@fJzBdSg@dB|_@"],[40,33,7181,"gCtHgApPIhKdB|P{Ddl@d@zIoArQq@hr@yDdf@sCvJuH|i@qFlLbBrDcCrl@sIt["],[40,48,7624,"rLyGxWcGtr@_Zx}@gj@|XgY~RcNffA{`@bg@c[bQ}EvG}FtIsBr\\sUjHgBtHcO~PiT"],[41,26,11831,"{Pn[}\\f`AyHnMgGvSgTfYyQ`II|OhJxWmArL|EdHbAbHCfJ}BbO`@tElB`IrHzIbA`KrC`AjEjNcChQ}@hYJdi@cPlc@uC|A_WDaWlOiCmEuRmBaPcHoDBsCbD_RoViDyLmIoJ}I}UsHgKq`@oXkQhB}PiAkGbNgHjf@wEvNgM~OgAp{@gVjeByWnUaOtTy@nEsD`EqE`UeCnhAyEbw@r@fKi@dl@jAraDzMli@f@nI`Orf@`ElTzChGmBpi@rHluAL~XgFjYhDlr@xDtKOfe@fGv^u@~I`@tO"],[42,41,3,""],[42,44,72,""],[43,41,3,""],[43,42,3,""],[44,4,62,"t@j@"],[44,45,89,"`BaF"],[46,35,2607,"kGzJwB`IuD~b@gCv|@|FjaAjD`NbRfd@jC`^hHhLzBhMvFpOlHjN|KlH`KbXnJjE`Kba@"],[46,39,3006,"lW|SnOuAhI}K|Wx@`a@fFrLG|EpHnCiBf^fPn^tFra@xO|CdElHjb@xRhF"],[47,38,7481,"qUxXmDlKiCy@wBhFoIjHg`Anf@gMhBmK{EkLkBqFj@iDfFwBBeF{EgFyA}NxEmKi@oYzEmHxFcF~LmCt@tBdLkBfEqUrA{TnVwFxC}G{C"],[47,46,162,""],[48,33,13035,"j@nCm@zBkXde@oPdf@}EdIwa@|\\uG|JsInGee@nh@{SvXaL|SuEnCcW|a@sTnRoPtJoNfTgHdFoBtKf@rTgDlO_Z`^}R~e@w@vGwW|UuN~CeShUcSp]sO~_@uK~KqJxViL|L"],[49,12,12,""],[50,43,2324,"jBxQpF|LjD~BfOk@vDxAlBpW|T`m@dAnYmChLvAxH|DfFdArWjEfYq@tSnBlIc@rOt@pJ~CrJmAhQpF~YpHtHhHy@bGwD"],[50,49,99,""],[51,49,155,"BjK"],[51,50,70,""],[52,14,2684,"~Xz\\j_@`k@d[fu@|Ztm@zLh_@pI`NjD~L`NxRfAtHvDrH"],[53,48,15333,"cDY}FbFu@tCeECcMzUoIjGcOb`@{UpW_Orc@QdJyG|Xe@fSsRri@cEnEq\\~J{Kxu@yGnOmCj\\cNho@}Vh[k_@ll@g\\f\\uI~@{U|XiRxImd@`]waAfpAys@hw@cGnMiRfUwPxNyNtE}`@lVkLbWiFxGoHpT"],[53,52,4285,"hOvO|\\fVh_@hh@dVro@nSlPbSzJ|e@bBfx@rUhN|KdThK~VrS|LxF`M`NzYpR"],[54,51,5463,"~DdInAhj@qBtJTlLaEbIy@bLoFpSwGlNgBfb@qB~KwFnJmBrJoC`DgDxTbBtRmE|ODtHsJbW_Fvo@bJvhArUbb@D~]|CpXbb@|k@zBpM|AzAUbCfJ~IpFrOsAdFjAbCtAhn@nCvNwCzOmDjFFrDgEfKgAjRcBnD_@~r@bAzJm@nNdBlTjKvObEzX"],[54,56,2405,"iNqRgF}MwIaNiWyYi]{h@ye@gd@_Xk`@mOuIsIwJIcC"],[55,47,8095,"jDvk@bJtu@uJdr@zHh`@`HzSbEd_@yBhPpGlVtObPl^pOjFvFxZxu@vS~Ut@tEtl@vnA`UfqAra@xbA~GbGxYfHdq@pm@nFxHlUlGbCng@eKhz@fDx`@gD`UaEhvBeErf@tDlvAQdTjLnm@bGjPKnI"],[55,60,6869,"sBzC}VlL{Lb@{HeXsBoXR}HaH{J{H_Yco@q_@sJ_CK_T`Bee@e@qNkM{W_C}RmHkNkFgCcPaTmMwIaUe`@}GoW"],[56,57,963,"uFaH{KwEaRx@eLyD"],[57,58,54,""],[57,59,49,""],[58,16,5329,"wCqDuGiAka@mg@_L{HcEuAmMRiKvFgTeKwCkJ}g@kz@wDoJao@e]uUmHqU{Sod@kRwGRUrFoEjNkBtRgElMofB{BwR|F"],[59,7,27,""],[59,58,83,"qAO"],[60,54,9088,"cX~@aNwBiHpCmDpEmPqBcW|JwFAkEgIiCA}DfEmG~PaNvG{GfNeFnCwBfJog@vLg]mCkA{HaIuOeJ}IgDw@}OfKm{@r\\yg@oAW~CwCh@kKbUiFrCmBfNiInMZzE{DrGUpGcC~FH|JqIvi@wNjBkOfc@b@dQeC`Ei@nJz@jYeDhOwAt_@wG~GyQlIsBxCBxG"],[61,60,1,""],[61,66,2344,"tEkAdk@klAd@cJpH_SzOuEtJ}LfHiB~c@sf@|TiG"],[62,56,7574,"aXfAeNuB_HhCyD|E{QmB{EvDgGRgFfDoFBeFsIeCFyD~DuFbP}NxHsGbNkFlCcCtJag@nL_]gCqA_IiI_PaJwIsDu@sOjKe|@t\\{d@]uFeFcIzFa^bb@{UhAiJgFeUqF}QbAcVzGc\\qF}VvAw[pU}UfUoUja@uV`EsEc@"],[62,61,3,""],[63,40,21465,"uEvApCl^[`IeSnfAkDjl@iF`N_FfW]|YcJbZuAt]aV|e@yCvKTzWwAhD}AbSaG`YyAnVm@vi@~@bi@_G~VuHll@uHrQmDn[qL~l@oCdHo@nKhCr^DlRiGd[]|RwAlGpBpHq@fErH|`Ad@fU|Lz^dAnU}@rSv@jQvDbKvDlUGnl@hBnNkEzc@PvGpQdw@Dp`@cC~g@oEh^}Oh[yBpJuIlKcR`^_X`m@}Sl~@WxEfAnGsClIkAjNh@tYgClUr@|]{Mfi@kBl[nAnNc@vI_@nF"],[63,53,8118,"KrNfIfd@jYvs@l@|J|R|`A~KpNzr@|o@nGvJtPxe@hCjDrThNb_@vHjVdNv]jd@nS|OdRbEvP|JlI|IbPpC`q@uAv`@mE`u@|Gzt@vMlqBr{AnMvDlm@jEdJdDnPh@nEkAv`AdK`IpD"],[64,10,9,""],[64,63,129,"zCh@"],[65,64,223,""],[65,93,18349,"cFiWgU_i@e@_HqKga@eMsTeDwM{Peb@sAeIIw^kEwPqBqXh@g~@qA{\\qW}eBaB}^mKat@qCae@`AcNaHw^HyMoCgn@cI_r@eByDsC[aJoIcRoJwTiBuc@ByHiHksAgn@_e@cI`Ewa@iF_L[iDPo{@pBoP_Ayf@x@yTmEmkAvAcFnCu^hJcd@~EoLbAiPlCoMH{U~@gHxGiMmBaItCsB"],[67,62,2342,"}GfNsUvGaMnOwLdJ}F|IeIdCwJ|LyOpEsHfSa@zIak@`lA"],[67,66,1,""],[68,55,4001,"W~AzAxCxBlQFtx@eCxJgCnk@{An~@Hxv@nLf{A`Ltv@qA~dAyT|{A"],[68,66,940,"aFpB}GdIE~Guc@}F"],[69,68,279,"oN~S"],[69,71,1174,"zCdG`Jc@pT~GfCqAdA{D}A}IxDeE"],[70,17,7100,"bA|GNfW~GtSvHzn@Fx^pChFzChAbH|PdC`^wBtRfG~h@zB`FpHfGrAzGg@nQoElKd@tYjBlMxBhEWtFpBbNip@gi@qPcS{S}^{Iu["],[70,65,7678,"bWrKvTnF~I|GhGdBjp@u]~h@}Bp}@z@vOrCrHxKbh@xMxP`YzP`CrIqFbUiEx`@pN`~@fEdHrAz[hTfVlKlMjB|Mu@jIjBlNxD|QfNfDZrLqFxl@lYxiAxVlc@pA|f@sAdj@bO"],[71,17,6875,"jU`VfE`RrQ_S|DcKlRwSrNgB|GjE|OzAfVlKnUj[bFbLhX~UbS`MvElEvIjPzJhG~DfKfU|[bBbFtSnQlP|Ib[hY"],[72,66,1219,"S`KqE~HsHxF_KjBaFrDgBdG"],[72,69,329,"~I~UzAfK"],[73,72,657,""],[73,75,419,""],[74,67,1879,"|B`g@Lpl@cLzMwMvD{FjE_BbG"],[74,73,5,""],[74,77,415,""],[75,77,1,""],[76,71,1129,"TbVtJvScBxUf@fD"],[76,75,1,""],[78,76,1,""],[78,77,1,""],[78,81,1450,"fHmA|FdB`A`AfAlJlMdJhIc@~DfDbEyClFcUnHsRsAyh@"],[79,74,422,""],[79,85,444,"tAkBVqh@`AC"],[80,70,2890,"rFqHpNnAf`@lPp^~]|T~GhVnPrMvLxJrQjIdAdVxYti@jBh_@zN"],[80,84,439,"}B}I{IqQyEmF"],[81,80,409,"hb@nO"],[81,84,368,"~LaS"],[82,78,757,"F`HpD`PdClAnCbG"],[82,85,266,"KsM"],[83,79,252,""],[83,82,159,""],[86,85,402,"`A`BFnLiClR"],[86,87,1431,"|BqLEqF|C_CtCwO"],[87,89,40,""],[87,90,73,""],[88,84,1422,"lBxHbArUbCdAzHlSpBdUm@nJuGrOeNht@qBrE"],[88,94,10364,"pEkF|Es@|GaHdU`IvEqA|GuOxAsTpD}EtK}XnVqNvQkGlNzAfRiDvj@mn@`IyQda@aH`\\qMh_@oUzUuGjGiFfQgG|SeDpt@}VjXa`@|JeJvXsQdZwIbUqN|CoExQkl@zCiV~Io]f^ol@vV_w@dYul@`GsVfOcMndAqi@lUgB"],[89,88,579,"hByBbQq@jWpI"],[89,90,58,"eA\\"],[90,99,13514,"n@}k@rHk~@cTcnApAak@`GsPbB}L`EkIhL}t@~B{FzO}ObIcVxH}\\kEyMs@ySiLaTQ{L`CkWf@g`@dMy_Av@e`@{p@s`@cDoEwBkI?eHdFmYlPg^xByAzQV~FeINeDqAaEbAcDKuf@yBaJqt@meA{JgV]mQlFoRgI{NT}Fj@eDjNkO`DyIvGqn@|CgGhDe^vCwCbTkk@bO{ZbH{DtBmFlZc`@pKuh@pA_R~KaMzLim@bb@em@vDma@zI}QeBiXxCcp@~D_VlF}MeBiMCgJuDgOuAgPvGwFtNoUkBukDhDgj@xDmPvCw\\jBgDvA}OxBoIz@se@q@ad@hN_`@dJar@tJw]"],[91,6,43,""],[91,93,184,""],[92,91,29,""],[92,95,125,""],[94,92,122,""],[94,95,96,""],[95,96,19,""],[96,93,112,""],[96,97,5774,"dIwGtGgUvJgUzKkMxH}a@nHyYrFmMxkA}z@jPmY|Jg@zHmDbOySbJgInByKtBqc@dF}PfL{KrEeNtb@aiCvBkG|GwItEkRpGeOdHmJfNqJ"],[97,98,7082,"bHaO~Nch@jc@kz@t`@gMhg@kJrm@oR~`@qa@br@ij@lt@k_AhyAu|Abd@ul@fZwQro@yK~LeS~KzJ~@_L"],[97,100,27617,"e^_Z{D{@sBsEqJ{@_ItD_m@iOmj@_@kN{Eyb@wFez@jIkIzBcBdCs[r@gW|IyE_@yEvAcLe@}GoCgEzAyB}AoUvKkNwBiXkOcJGaCvBuRtC_n@c@u}Bo~D{g@s]yAie@Rgf@qDeLkAmReHyOiFwZeFyGkLKo^i[_JaZeAuMIc[kD_[@}d@_Iwt@_IoJ{Wcg@cGiQ_LyVuCsBoBeHoOyT}BkHcV{["],[98,8,52,""],[98,52,43144,"vArH_HpDm@nFjFp~@[lObB~RjB|gAnJvdAfFdz@fVdvBtNr[lJr_@nIre@xJzWbIbKpGnRrApMrD|nA|GxQbBpYtJtc@_@|g@`Bzz@`Pbm@|H~t@\\~UrIxTdD~BlFtStXjf@fHvSrBpM~GdNfo@|g@zEYjUb_Ar@`Fq@hDh@dXjD~MdFfJbDjOc@pI|A|JdYp_@fArI`FfFzApa@jFvc@^hm@rFlu@m@~GpBfc@xTnp@bF~a@h@fSfMrxAHfOjDtYxObq@jFrLfEbEtO|m@jBnRu@zHRrW|BnQrCwAhHfG|GIlTjFbOcAvRgFnBzAlKkFy@xCs\\~]gHtc@o@ds@tDfSxHbLnNt_ApMrh@hUpq@jN~IbEx]rKja@l@`Oy@~JbApRbKt^jFp_@~Cnb@Rj[~CpJfEha@zGxz@bBhe@hEtV@dH`G`FrEdI~H~Yjb@`@mBjd@gCpHgD_C_Lg@sUwNoOvDkBrKmF|~@sEx]yNls@cKvQuB|HcLlbA]ld@~Dd]dAlc@hFze@LfM"],[99,21,46,""],[99,100,336,"fM_I"],[100,101,9892,"iBab@CidAeDsxBjBwUkEs[{B{k@b@cLxQsBvG}EhHi\\`Xyv@dGa[d\\ihAhPo\\hIm]pS_jAnF}QdJugBvHwFvE{NfIsEtByHz@sLzEyG|Q_{@fOcu@nBeQnEsFvN_FdKgQnByL|B_aCjByNdD{K`GwPvMiU~F}O`CsN`Eyo@gBoo@Dwe@lR_p@fPcz@vJ_x@lDyc@"],[101,102,15,""],[101,103,4,""],[102,15,6,""],[103,9,10658,"{CiFgf@sW}TeHsClC{OaD{\\yRiLkPMwH}BsGgL{N{Z{[mcAwt@yFsGaDoL}LJuM{HcKXqJaByQoIiNgBkO_Qc[ei@qFkXgKc]gRg^sMia@wIwNiI_GiHcNeZoHkNiLgJsB{TmNoCoGoEuB{DkGaFaTuEoGuMeCiEoF_O{GwOaDiSmPye@cTeoA{`Amd@eZkZDkBvBsN~DbAiTsGii@"],[103,102,17,""],[104,2,9,""],[104,108,9020,"t@zCdDlAtOqH~Np@hItEjPiAjb@rGrPrFt]sKhGdAxi@}JbF}IbDkQ|DiHfFyThH}IzGc@hQaRpMo]bZwU`FqHjRwaAtJiOFcQ{DiHy@qGkB]{@{BwIhDkAy@OwMmDg\\wFwVmN{Tk@oMmD}SjHy_AzDgIhDwFxb@sZjWcGzAoEcAqFqGiI}@yOyCuDy@kTwAsGa@gZrKm\\vJch@nEu|@q@oU`Cu`@zY{~@~AeUM{LhGgShHuG~JZnE_BrH{O|QaUrb@{^|Tcp@zB{DvH_AxA_L"],[105,19,20,""],[105,107,166,"jC?"],[106,105,124,""],[106,107,90,""],[107,113,18798,"dL{^xAuJhQa]pQ}ShX}AlIuItHiMbHsUhOwUrdA{rAbk@__@~vAco@fL{_@xE}j@jTsk@fK_Orr@gv@`McJhSeZfJaIbGmNnSqJtEyOtR_Xv@ga@b[ye@OgW|@kIbKaZd@wHpE}RjFgIbAgJo@go@bE{f@gBuRnCo_@z@ad@tEwb@~DmJjOin@lXm}AhHgSbCmD~IiE~IeTbNgbAeVoeA_Fw]gCg}@dC}i@dn@mnBtf@_tAdMgh@fNk\\rAaZtJyo@_Asx@|D}j@|DyTxBuj@hLks@tDu|BjTa^fbAin@f{@qlAzSoQfDmLxCwZvBezC`C}_AeE{bAaTap@hEwLsB_N`AuQ"],[108,106,628,"|HTdJxK|D|GpDnNFzE"],[109,108,2457,"vKl@pGhNfEzC`U`\\dChH|YrGtFc@r@~Fhg@zeANvGnBtDvHzEzFqDvM_BhBzFhLjK"],[110,18,12,""],[110,104,14742,"mHxMsWfWgJj_@mYrm@wRvrA`@b]eKd]oB\\sM|`AiBj^@rTr@WnDtHfJvb@rKpZ~CdXaA~MxBrSfTbUdDvKnC`CjN`z@l`@rb@hA~G~Aff@pDdO~EjHbGzBfFmA`o@xNhB{@~A|DlJ~GbVh^zDD~l@pq@nP{J~L{@`JnEdV|DvZaAhd@nWdDxEdRfAvQ|DlNtThJjT~RnQdId\\jEvCdBjLhNlUxMvKhJdDrI~OjE|B`T~WzWbObHWpHhEfAlES|NhKrEjHfLhAfG~BnA|@vRlJjYX~HjOveAfBdD~IpD|EdF|K~\\jB`@"],[111,109,12098,"fVtIff@zu@xHxCXbPrCrLbN|RnWM~\\{DjUn@vNzD|`@lCfVfNbm@uL~QwGrJgNbUqJ`o@cC~ErArJYvp@_MvRr@tCtDr`@pKzz@kGze@wJ`Ot@|b@bWvK{@jL|Dvf@["],[111,110,2863,"mDhEeKfEkShA}[eDcNuEcPdBic@R{UcCeZiHwElHiHsQmFgHeDO}DhFqZtz@"],[112,109,11488,"bCrDrWrNvHD`VpHv]|@|XlDjTzIh\\dFxSjHjLZxFnCb`@n_@dMzDdVfUbJrEfLn[b@tHdH|]dThi@rCzA~VpHnY]dn@lKfc@lAxXlU~JhBxFbLd]pCnOpFxNRtDdFfOfJpP\\"],[112,111,1535,"y]blA_e@d~@"],[114,5,97,""],[114,113,20,""],[115,114,354,"nDzFtAvJfGfE"],[115,116,3676,"uOuJwDn@uJwEuI{NmPqQeBHoCcDiO_WeCKsEqG_EkBiEsJiMaJ_j@yD}RoI"],[117,115,1647,"W~e@dD|gAy@dQn@nd@mLho@"],[117,116,4866,"sJ|GcKnCwWnQ{YhHiQrO}VlAeFlEa[jNaGf@sLfHwJbB"],[118,11,210,"GfC"],[118,116,9183,"zCjAdN[bI|B`AoCdAxKdBg@tD_DxJaT`BoOvKkUn@jCxBgDbKqBrGvDlUzFjFtFlC|J~B~AbDjZA|Jf@hBxBMjIta@~X_e@fEkEzIoAjHtNbBrYvEbKvJAzZ}K~U`HfLoFfMiNvkA}OjShPjH`CpIrI|a@pTbI~@pJpIxIzLxIbTCpGpElHfBhMxPfCve@r@tOtB|EpB~GrKbLvJpJi@"],[119,23,18181,"gE}FsDsAw[gD_ODyTaIqEPiMfJwT`@aDsIuHaKmj@yRi\\rDqE~Bs_@ud@{C}AcBmGgL{G{Im[mEqH_ByIiBe@iI_YqCqDm[cO_EsH}K{j@kN{EwE{F{B}TwBqF_E_XyF{j@_FgTeDyFsBqPoMo_@{MgYcHiJaDmXW}\\qDyPu@wWcEmTIuWjEiRb@qHc@yPjGua@`H{K~EoO_@aQfC_d@aP}tAyCgDO{KqBMqE}GgAqU{C}NcTeZ[aJvAoMf@o]_Fgh@GisAzByUiCyh@|SkwAk@sPn@_PcKsf@fI{UmCiAmDpBkDkG{CkA"],[119,112,17744,"xGfmDwJjZ_FzZeRxH_J`S}IzWmUp_A`Ani@{@~p@hFti@pJv`@zDxXrAnMLhRlDrHtBbq@aA``@nSxl@o@t`@oIdk@aJpQm@dFyKtYgDlp@|@|Kq@rh@vBr\\WzHiq@l`AiB|OdDz[sLtn@m@dUmIbq@b@`x@~Iha@tHfs@vQpmAeE`a@uLft@wTp{@f@f_AcBbyAbAz`AfC`j@sClZuFpN_BrTxMp_BrB|G@dJue@hhCsStpAm@pj@gP~sAwI`Z}Mfs@cL`qA{W`gAcH~g@yA~|A}TfrAsD|LkDhZeHlXgA|JTdb@aNfd@wE|d@YhUoDp^cC`{@`@t`AcNtfAnA`Y"],[120,118,7603,"nOvv@`d@tfAl{@|{ACrHjKh\\l^rV~QpFvm@|g@|t@bw@jUf]n|@bRlMJ|RtIrBKdWpQlMhE|AhFpKiCjCnGlGvDVhCzDzDhEOnDdBrR`ZtOhN`HfNtA|GhMxNvNfZtPvPzPdGrGbHvGOjCgBzCtAbBi@~JzEjEhEbE~JjEpBnDeG"],[120,119,137,"eEzI"]]},"border":"kuy\\cqpt@hr@qz@~s@yaD|iArsAzKuH~`CsvJ|T{Tz`@jXjc@yKnW__@|Ago@bm@gcAoDadAhjAaoApFgjB{i@c|ApGezBlf@wFbf@qe@zAej@tm@aUeBmvBga@mCX{}@dNmQli@jLte@ec@~j@owCzSpM|sAqnApp@zHvTig@fb@lY~fAcr@pbCi|B~Ayx@t^ki@pe@{Tf_@nJhaAodA~uAfTjMyd@`zB~`A~\\po@vtBiiAv~@eFdwDz~D~qBn\\jb@q@rc@g}@|uAsSvVoy@re@nIkNqvCjr@uiAdM_qAaZ_o@rs@acAaH{vHhj@ymBjGw~C_\\msFl\\o_AuGsqB|[asE`zD}vLht@{fAbh@kLrj@m~CfaAigAdw@anDyY}_GddD~v@fNs}BtpJgpEbtAsKtkFgnHxkBgNwj@_iNrwAi_S`u@cpXgr@qaHrFuyDa_@__@vHejIfhBmrQx{CyyCtPzMlr@cdGdH_fEtxCmuKrx@}sKus@maHrdCdClCsxFhl@ax@ygBoiCoqBgcHi`FugTsk@keHi[kUk]gcBd[meAxDq{Emc@ghErg@qtJsc@esBL_uGkeB_qFsLwwCitAulEotIcgJo_BevF_HajBwlBgeCgNqbBeoAoFueAdt@cpAfhCgnCx}Ak`@hy@gnA_a@m}@{{@ubAmAuzCucBy_BixCzDyzG~wAkfBfj@ufBbjA_~O_iBsiDea@wqC}h@gZujBomDcu@{k@kx@eG_`@qyBhe@asCkGumFij@qoEmjCsrEeDczAkq@eaAwdAvZmp@uPqkEacEiXuqBaa@_k@nMsnIqhAyMq\\i]ka@~NgMekBlw@}nAqHegAet@qz@amAwhFz_@mpH_r@wYiDig@j_@{J}Lwx@v|@yx@fYkfDuSue@rGoeCpWwR{Wy{@ib@oPlI_{@oa@cR_UdP}zAgKcJjh@mZ_Esd@xq@uTwH{rAxw@m`@p|Ao`@xAukA~oCgb@iUgf@feC_kAdL}cAbbFmgCt{BsEvfDc[hjAdVfnA}@xsCzhFrkGuoBdsDsm@|eDrb@vlFgXfsBdzBxeEusC~bFcqCh^e_AquDyeDfOqhDehD_m@`LmbRkfLew@bv@}}@nqF`}Ah_J_q@ptFw`CntD}\\txAeEhjE_a@zqBjdCdtJjr@l{@dJzaB|UnFr|@d_DxmC|dBdy@~uCyCnpEd{AznIcDv}Crd@v_BmUp~AvwBzjLqNr|Big@h|@x}@|xB{h@rqKuaAtfCwOjeBzRhaAcNpzFnPx{AoZfk@oa@xDsRxu@a~@t_@kUf}BiWpk@c^DbGpq@gl@{UyWpRuGqWmP~]w\\bJim@w\\mMprAvP|Wqa@tw@uEvqH}j@lxA}u@~j@eYkG}|@|yBa\\l{D`\\b}C}Xvo@`Cx|@qk@zOmUddCa@lyFkVnv@|v@dqC}JtiCbj@lw@{OxdAdh@xsAqEphBvdAxgAfe@pvAuc@~sDtl@|sAsm@nyBzBf`Dix@uKiVxV`IjzDu~@l~B|B`u@w`AdWqNzi@}b@bByx@xpCq_@oVes@rpAsaByS}r@|x@mVqKgZl\\wWeZ{h@le@mXeEmD_j@sh@jd@qy@liFfHdpAad@no@pZjjBqu@|cArLrjAuj@hT`Lju@{ZpRomAtxFx@zcLwi@zr@kcAdPrU`uBuv@`y@hOpfBuP|t@e]aD}a@diDkl@tc@hLhy@reDfcAhmAxqFjz@bd@hWjn@|f@oUvo@zO`FdyB~kArv@zx@gGpdCnpAhy@ii@he@e{At`@rt@j{Aed@zfB__Ez|@t`@pl@eWjjAluAda@{F|Ezg@h_A`\\|d@n|BfYeQlGdVur@p}@bb@hqBrKfQ|g@qQrp@rdBxTdyByk@|x@{I|hA}c@jHsUtqD|`@t`A_j@xv@jh@~{@o}@naBoUvwB`Yp|@kl@xaAlPx{@j_@_SlKtjCj\\|Wwd@daAkM~~Fuh@pOlFpiFwuAdz@}WvqAmrDb\\ek@zb@yS~sDzJ|tDa]d~Dv\\|qDuMj}@wb@rXm]}_@qn@rKaGnbCru@j]~GlgAkp@zOaLphBwq@bl@hBr\\reAyC|Ub^rS`{BmVlfCxTjqAja@hi@bc@lBbWnwBhy@l^_JteAz]fpAxEd~Czd@}A|Ut_Cxo@_PbPnc@wOjcBjVjrAtp@d~@fa@n_DtHhNx^iR`Ova@|c@doFxCwV|X`J|TaX~MxQ~Gmw@lf@kE|e@xcD~q@~{@we@rdArFlc@hs@mX|]~w@~UfkBmz@ln@ri@fXbHmTtSd[ce@lvC`Sx~@kDjjDfv@b_An|@u^pUfhA|l@~f@|FvkBnc@c`@hf@zXjh@{m@h`@f{At]zJ"};

/* Хот, сумын нэрийг аймагт буулгана: «Эрдэнэт» → Орхон, «Сэлэнгэ, Сайхан сум» → Сэлэнгэ */
const PLACE_ALIAS = { 'Эрдэнэт': 'Орхон', 'Дархан': 'Дархан-Уул' };

const SVG_NS = 'http://www.w3.org/2000/svg';
/* Web Mercator [0..1] — хиймэл дагуулын хавтантай давхцана */
const mercX = (lon) => (lon + 180) / 360;
const mercY = (lat) => { const s = Math.sin(lat * Math.PI / 180); return 0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI); };
function project(lonlat) { return [mercX(lonlat[0]), mercY(lonlat[1])]; }
function decodePoly(str, f = 1e4, from = [0, 0]) {   /* → [өргөрөг, уртраг]; from — өмнөх цэг */
  const out = []; let i = 0, la = Math.round(from[0] * f), lo = Math.round(from[1] * f);
  const next = () => { let r = 0, sh = 0, b; do { b = str.charCodeAt(i++) - 63; r |= (b & 31) << sh; sh += 5; } while (b >= 32); return r & 1 ? ~(r >> 1) : r >> 1; };
  while (i < str.length) { la += next(); lo += next(); out.push([la / f, lo / f]); }
  return out;
}

/* Хоёр аймгийн хоорондох зам: сүлжээнээс хамгийн хурдан замыг (Dijkstra) олно.
   Сүлжээг 231 хосын жинхэнэ замаас угсарсан тул хос бүр өөрийн замаараа явна. */
let NET = null;
function roadNet() {
  if (NET) return NET;
  const ll = decodePoly(GEO.net.n), adj = ll.map(() => []), at = {};
  GEO.net.e.forEach(([u, w, sec], k) => { adj[u].push([w, sec, k]); adj[w].push([u, sec, k]); });
  GEO.net.a.forEach((name, k) => { at[name] = k; });
  NET = { ll, xy: ll.map(([la, lo]) => [mercX(lo), mercY(la)]), adj, at, mid: [], paths: {} };
  return NET;
}
function shortestRoad(N, s, t) {
  const V = N.xy.length, dist = new Float64Array(V).fill(Infinity), prev = new Int32Array(V).fill(-1), via = new Int32Array(V).fill(-1), done = new Uint8Array(V);
  dist[s] = 0;
  for (;;) {
    let u = -1;
    for (let i = 0; i < V; i++) if (!done[i] && dist[i] < Infinity && (u < 0 || dist[i] < dist[u])) u = i;
    if (u < 0 || u === t) break;
    done[u] = 1;
    for (const [w, sec, k] of N.adj[u]) if (dist[u] + sec < dist[w]) { dist[w] = dist[u] + sec; prev[w] = u; via[w] = k; }
  }
  if (dist[t] === Infinity) return null;
  const hops = [];
  for (let x = t; x !== s; x = prev[x]) hops.push([prev[x], x, via[x]]);
  const pts = [N.xy[s]];
  for (let i = hops.length - 1; i >= 0; i--) {
    const [u, w, k] = hops[i], e = GEO.net.e[k];
    if (!N.mid[k]) N.mid[k] = decodePoly(e[3], 1e4, N.ll[e[0]]).map(([la, lo]) => [mercX(lo), mercY(la)]);
    pts.push(...(e[0] === u ? N.mid[k] : N.mid[k].slice().reverse()), N.xy[w]);
  }
  return pts;
}
function roadBetween(a, b) {
  if (!a || !b || a === b || !GEO.net) return null;
  const N = roadNet();
  let s = N.at[a], t = N.at[b];
  if (s === undefined || t === undefined) return null;
  const flip = s > t;
  if (flip) [s, t] = [t, s];
  const key = s + '-' + t;
  if (!(key in N.paths)) N.paths[key] = shortestRoad(N, s, t);
  const p = N.paths[key];
  return p && (flip ? p.slice().reverse() : p.slice());
}

function toAimag(place) {
  const p = String(place || '').trim();
  if (PLACE_ALIAS[p]) return PLACE_ALIAS[p];
  if (AIMAG_LONLAT[p]) return p;
  return AIMAGS.find((a) => p.indexOf(a) === 0) || null;
}

function svgEl(tag, attrs) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const k in attrs) node.setAttribute(k, attrs[k]);
  return node;
}

/* Бодит заруудыг дугаар, хугацаагаар шүүнэ. Чиг ба үүрэг тусдаа түлхүүртэй. */
function collectRoutes(rows, now = Date.now()) {
  const routes = {};
  const ads = [], seen = new Set();
  const add = (from, to, ad) => {
    const a = toAimag(from), b = toAimag(to);
    if (!a || !b || a === b) return;
    const key = JSON.stringify([a, b, ad.role]);
    if (!routes[key]) routes[key] = { a, b, role: ad.role, ads: [] };
    routes[key].ads.push(ad);
  };
  for (const row of rows) {
    if (!row || !row.id || seen.has(row.id)) continue;
    seen.add(row.id);
    const departure = Date.parse(row.depart_date + 'T' + (row.depart_time || '23:59:59') + '+08:00');
    if (!Number.isFinite(departure) || departure < now || (row.status && row.status !== 'active')) continue;
    const ad = { row, id: row.id, from: row.from_loc || '', to: row.to_loc || '', role: row.role,
      a: toAimag(row.from_loc), b: toAimag(row.to_loc) };
    ads.push(ad);
    add(ad.from, ad.to, ad);
  }
  return { ads, routes };
}

/* Аймаг бүрт хэдэн чиглэл холбогдсон */
function aimagWeights(routes) {
  const w = {};
  for (const key in routes) {
    const r = routes[key];
    w[r.a] = (w[r.a] || 0) + 1;
    w[r.b] = (w[r.b] || 0) + 1;
  }
  return w;
}

/* Газрын зураг: хил, чиглэл (жинхэнэ замаар), аймгийн цэг ба нэр. Байрлал, томруулалт нь mapView-д */
function drawMap(svg, routes, onPick) {
  const weights = aimagWeights(routes);
  if (!mapView) return;
  const land = svgEl('path', { class: 'map-land' });   /* хиймэл дагуулын горимд CSS-ээр зөвхөн хил */
  svg.appendChild(land);
  const group = svgEl('g', { class: 'map-routes' }), lines = [];
  for (const key in routes) {
    const r = routes[key], count = r.ads.length, width = Math.min(10, 3 + count * 2);
    const pts = roadBetween(r.a, r.b) || [project(AIMAG_LONLAT[r.a]), project(AIMAG_LONLAT[r.b])];
    const casing = svgEl('path', { class: 'map-route-case', fill: 'none', 'stroke-width': width + 3 });
    const line = svgEl('path', {
      class: 'map-route' + (r.role === 'driver' ? '' : ' map-route-request'),
      fill: 'none', 'data-a': r.a, 'data-b': r.b, 'stroke-width': width
    });
    const title = svgEl('title', {});
    title.textContent = r.a + ' → ' + r.b + ': ' + (r.role === 'driver' ? 'Жолооч' : 'Тээвэр хайгч') + ', ' + count + ' зар';
    line.appendChild(title);
    line.setAttribute('tabindex', '0');
    line.setAttribute('role', 'button');
    line.setAttribute('aria-label', title.textContent);
    const choose = () => onPick(r.a, r.b);
    line.addEventListener('click', choose);
    line.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(); }
    });
    group.appendChild(casing);
    group.appendChild(line);
    /* Жолооч, тээвэр хайгчийн шугам нэг замаар явбал хоёр тийш нь бага зэрэг зайлуулна */
    lines.push({ a: r.a, b: r.b, pts, el: line, casing, off: r.role === 'driver' ? 2.5 : -2.5 });
  }
  svg.appendChild(group);
  const top = svgEl('g', { class: 'map-top', 'aria-hidden': 'true' });   /* сонгосон чиглэл — mapView.raise */
  svg.appendChild(top);

  const pins = document.getElementById('mapPins'), marks = [];
  const held = pins.contains(document.activeElement) ? document.activeElement.dataset.aimag : '';
  pins.textContent = '';
  for (const name of AIMAGS) {
    if (!AIMAG_LONLAT[name]) continue;
    const b = el('button', 'map-aimag' + (weights[name] ? ' has-routes' : ''), null);
    b.type = 'button';
    b.dataset.aimag = name;
    b.setAttribute('aria-label', name + (weights[name] ? ', ' + weights[name] + ' чиглэл' : ', чиглэл алга'));
    b.appendChild(el('span', 'map-dot', null));
    const label = el('span', 'map-label', name);
    label.setAttribute('aria-hidden', 'true');
    b.appendChild(label);
    b.addEventListener('click', () => onPick(name));
    pins.appendChild(b);
    if (name === held) b.focus({ preventScroll: true });   /* зар ачаалж дуусахад гарын фокус алдагдахгүй */
    marks.push({ name, el: b, label, p: project(AIMAG_LONLAT[name]), w: weights[name] || 0 });
  }
  mapView.set(land, lines, marks, top);
}

/* Нэрийг газрын зураг өөрөө байрлуулна: давхцвал нуугдаж, томруулахад гарна (сонгосон нэр үргэлж) */
function placeLabels() { if (mapView) mapView.labels(); }

let placeTimer = 0;
if (typeof window !== 'undefined') {   /* тестийн орчинд (vm) window байхгүй */
  window.addEventListener('resize', () => { clearTimeout(placeTimer); placeTimer = setTimeout(placeLabels, 200); });
}

/* Сонголт: { from, to, quick }. from, to — аймаг, эсвэл зарт бичсэн газрын нэр; quick — УБ ⇄ Дархан.
   Хоёулаа бол яг тэр чиглэл; ганц аймаг бол тийш, тэндээс явах бүгд; ганц очих газар бол тийш явах нь. */
const QUICK = ['Улаанбаатар', 'Дархан-Уул'];
function pickMatches(ad, pick) {
  if (pick.quick) return ad.a !== ad.b && QUICK.includes(ad.a) && QUICK.includes(ad.b);
  if (pick.from && pick.to) return routeMatches(ad, pick.from, pick.to);
  if (pick.to) return (ad.b || ad.to) === (toAimag(pick.to) || pick.to);
  return !pick.from || ad.a === pick.from || ad.b === pick.from;
}

/* Сонгосон аймаг, чиглэлийг зураг дээр тодруулна. Зургийг дахин зурахгүй — гарын фокус байрандаа үлдэнэ */
function markPicked(pick) {
  const ends = pick.quick ? QUICK : [toAimag(pick.from), toAimag(pick.to)], any = pick.quick || pick.from || pick.to;
  const mark = (node, on) => { node.classList.toggle('is-picked', on); node.setAttribute('aria-pressed', String(on)); };
  for (const g of document.querySelectorAll('.map-aimag')) mark(g, ends.includes(g.dataset.aimag));
  for (const line of document.querySelectorAll('.map-route')) mark(line, !!any && pickMatches(line.dataset, pick));
  placeLabels();   /* сонгосон нэр томордог — дахин байрлуулна */
  if (mapView) { mapView.raise(); mapView.focus(pick); }   /* сонгосон чиглэлийг дээр нь гаргаж, тийш очно */
}

/* Сонголтод таарах бодит зарыг чиг, үүрэгтэй нь жагсаана. */
function renderPicked(pick, data, onRoute, onReset) {
  const box = document.getElementById('mapPicked');
  box.textContent = '';

  const mine = data.ads.filter((ad) => pickMatches(ad, pick));
  document.getElementById('mapCount').textContent = 'Сүүлийн 100 зараас: ' + mine.length + ' зар';
  box.appendChild(el('h2', 'profile-h2', pick.quick ? 'УБ ⇄ Дархан'
    : pick.from && pick.to ? pick.from + ' → ' + pick.to
    : pick.to ? 'Очих аймаг: ' + pick.to : pick.from || 'Бүх чиглэл'));

  /* Маягт сонгосон чиглэлээрээ бөглөгдөж нээгдэнэ. УБ ⇄ Дархан-д хоёр тийшээ тус тусын товч */
  const adds = el('div', 'map-add', null);
  const add = (text, cls, from, to) => { const a = el('a', 'btn ' + cls, text); a.href = orderRouteUrl(from, to); adds.appendChild(a); };
  if (pick.quick) {
    add('УБ → Дархан зар оруулах', 'btn-primary', QUICK[0], QUICK[1]);
    add('Дархан → УБ зар оруулах', 'btn-ghost', QUICK[1], QUICK[0]);
  } else add('Энэ чиглэлд зар оруулах', 'btn-primary', pick.from, pick.to);
  if (pick.from || pick.to) {   /* хоёр цэс тус тусдаа тул нэг даралтаар бүх зар руу буцна */
    const all = el('button', 'btn btn-ghost', 'Бүх чиглэл');
    all.type = 'button'; all.addEventListener('click', onReset);
    adds.appendChild(all);
  }
  box.appendChild(adds);

  if (!mine.length) {
    box.appendChild(el('p', 'profile-empty', 'Энэ чиглэлд одоогоор зар алга. Та зар оруулбал жолооч, зорчигч харах болно.'));
    return;
  }

  const ul = el('ul', 'map-list');
  for (const r of mine) {
    const li = el('li', 'map-item');
    li.dataset.adId = r.id;
    const choose = el('button', 'btn btn-ghost map-route-choice', r.from + ' → ' + r.to);
    choose.type = 'button';
    choose.addEventListener('click', () => onRoute(r));
    li.appendChild(choose);
    li.appendChild(el('span', r.role === 'driver' ? 'badge badge-passenger' : 'badge badge-request',
      r.role === 'driver' ? 'Жолооч' : 'Тээвэр хайгч'));
    if (!r.a || !r.b || r.a === r.b) li.appendChild(el('span', 'map-item-meta', 'Схемд байрлуулаагүй'));
    ul.appendChild(li);
  }
  box.appendChild(ul);
  const cards = el('div', 'map-cards');
  for (const ad of mine) cards.appendChild(createPost(dbRowToPost(ad.row)));
  box.appendChild(cards);
}

/* Мэдэгдэх аймгийн нэрийг нэгтгэнэ; бусад газрын бүтэн нэрийг хэвээр тааруулна. */
function routeMatches(ad, from, to) {
  return (ad.a || ad.from) === (toAimag(from) || from) &&
    (ad.b || ad.to) === (toAimag(to) || to);
}

function orderRouteUrl(from, to) {
  const params = new URLSearchParams();
  if (from) params.set('from', from);
  if (to) params.set('to', to);
  const query = params.toString();   /* params.size хуучин утсанд байхгүй */
  return 'index.html' + (query ? '?' + query : '') + '#order';
}

/* Өгөгдөл авах хэсэг SVG-ээс хамаарахгүй. */
async function loadMapData() {
  try {
    const rows = await dbListAds();
    const saved = writeAdsCache(rows);
    return { ...collectRoutes(rows), state: 'ready', saved };
  } catch (error) {
    const cache = readAdsCache();
    if (Number.isFinite(cache.savedAt) && cache.savedAt > 0) {
      return { ...collectRoutes(cache.ads), state: 'stale', savedAt: cache.savedAt };
    }
    return { ...collectRoutes([]), state: 'error', error };
  }
}

/* ── Газрын зураг: томруулж, чирж харна. Хиймэл дагуулын хавтан (NASA), удаан сүлжээнд схем ──
   Нэг хуруу хуудсыг гүйлгэнэ, хоёр хуруу томруулна. Ctrl + дугуй, +/− товч, гарын сум. */
let mapView = null;
function createMapView() {
  const box = document.getElementById('mapAtlas'), svg = document.getElementById('mapSvg'), tl = document.getElementById('mapTiles'), hintEl = document.getElementById('mapHint');
  if (!box || !svg || !tl) return null;
  const TS = 256, ZMAX = 9.5, cl = (x, a, b) => Math.min(b, Math.max(a, x));
  const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* Зөвхөн зам (хиймэл дагуулын зураг татахгүй): хэрэглэгчийн сонголт, сонгоогүй бол удаан сүлжээ, дата хэмнэх утсанд өөрөө асна */
  const conn = navigator.connection || {}, LITE_KEY = 'unalaga_map_lite', liteBox = document.getElementById('mapLite');
  let lite = !!(conn.saveData || /2g$/.test(conn.effectiveType || ''));
  try { const own = localStorage.getItem(LITE_KEY); if (own) lite = own === '1'; } catch (e) { /* хадгалалт хаалттай */ }
  const TILE = 'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/BlueMarble_ShadedRelief_Bathymetry/default/GoogleMapsCompatible_Level8/{z}/{y}/{x}.jpeg';
  const BOX = [mercX(87.6), mercY(52.2), mercX(119.9), mercY(41.5)], LIM = [mercX(80), mercY(55.5), mercX(127.5), mercY(37.5)];
  const BORDER = decodePoly(GEO.border).map(([la, lo]) => [mercX(lo), mercY(la)]);
  const tiles = new Map();
  let w = 1, h = 1, zMin = 3, v = { x: (BOX[0] + BOX[2]) / 2, y: (BOX[1] + BOX[3]) / 2, z: 4 }, anim = null, raf = 0, dirty = true;
  let land = null, lines = [], marks = [], top = null, focusKey = '', hintT = 0;   /* focusKey '' — Монгол бүтнээрээ */
  const Wz = (z) => TS * 2 ** z;
  const scr = (p) => { const W = Wz(v.z); return [(p[0] - v.x) * W + w / 2, (p[1] - v.y) * W + h / 2]; };
  function setLite(on) {
    lite = on; liteBox.checked = on; box.classList.toggle('is-lite', on);
    /* Зам, хил OpenStreetMap-аас (ODbL) — хавтангүй үед ч заавал харуулна; хиймэл дагуулын зураг NASA-гийх */
    document.getElementById('mapAttr').innerHTML = (on ? '' : 'Зураг: NASA. ') + 'Зам: <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>';
    if (on) {   /* татаж байгаа зургийг ч зогсооно */
      for (const im of tiles.values()) { im.onload = im.onerror = null; im.removeAttribute('src'); im.remove(); }
      tiles.clear(); box.classList.remove('has-tiles');
    }
    dirty = true; kick();
  }
  liteBox.addEventListener('change', () => {
    setLite(liteBox.checked);
    try { localStorage.setItem(LITE_KEY, liteBox.checked ? '1' : '0'); } catch (e) { /* хадгалалт хаалттай — энэ удаад л үйлчилнэ */ }
  });

  /* Камер */
  function clampV(t) {
    const z = cl(t.z, zMin, ZMAX), W = Wz(z), hw = w / 2 / W, hh = h / 2 / W;
    return { z, x: LIM[2] - LIM[0] < 2 * hw ? (LIM[0] + LIM[2]) / 2 : cl(t.x, LIM[0] + hw, LIM[2] - hw), y: LIM[3] - LIM[1] < 2 * hh ? (LIM[1] + LIM[3]) / 2 : cl(t.y, LIM[1] + hh, LIM[3] - hh) };
  }
  function fit(pts, maxZ) {
    let x0 = 1, y0 = 1, x1 = 0, y1 = 0;
    for (const [X, Y] of pts) { x0 = Math.min(x0, X); y0 = Math.min(y0, Y); x1 = Math.max(x1, X); y1 = Math.max(y1, Y); }
    const pad = 44, z = Math.min(maxZ, Math.log2(Math.min((w - 2 * pad) / Math.max(1e-7, (x1 - x0) * TS), (h - 2 * pad) / Math.max(1e-7, (y1 - y0) * TS))));
    return clampV({ x: (x0 + x1) / 2, y: (y0 + y1) / 2, z });
  }
  const overview = () => fit([[BOX[0], BOX[1]], [BOX[2], BOX[3]]], 99);
  function go(t, ms) { t = clampV(t); if (REDUCE || !ms) { anim = null; v = t; } else anim = { a: { ...v }, b: t, t0: performance.now(), ms }; dirty = true; kick(); }
  function zoomAt(px, py, dz, ms) {
    const W0 = Wz(v.z), X = v.x + (px - w / 2) / W0, Y = v.y + (py - h / 2) / W0, z = cl(v.z + dz, zMin, ZMAX), W1 = Wz(z);
    go({ x: X - (px - w / 2) / W1, y: Y - (py - h / 2) / W1, z }, ms);
  }

  /* Хиймэл дагуулын хавтан: шинэ түвшин ачаалагдтал хуучнаа доор нь үлдээнэ */
  function place(im) {
    const z = +im.dataset.z, s = 2 ** (v.z - z), Wt = TS * 2 ** z;
    im.style.transform = `translate3d(${((im.dataset.x * TS - v.x * Wt) * s + w / 2).toFixed(1)}px,${((im.dataset.y * TS - v.y * Wt) * s + h / 2).toFixed(1)}px,0) scale(${(s * 1.003).toFixed(4)})`;
  }
  function renderTiles() {
    if (lite) return;
    const tz = Math.round(cl(v.z, 2, 8)), n = 2 ** tz, s = 2 ** (v.z - tz), Wt = TS * n, cx = v.x * Wt, cy = v.y * Wt;
    const x0 = Math.floor((cx - w / 2 / s) / TS), x1 = Math.floor((cx + w / 2 / s) / TS), y0 = Math.max(0, Math.floor((cy - h / 2 / s) / TS)), y1 = Math.min(n - 1, Math.floor((cy + h / 2 / s) / TS));
    const want = new Set(); let pend = 0;
    for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) {
      const k = tz + '/' + tx + '/' + ty; want.add(k); let im = tiles.get(k);
      if (!im) {
        im = new Image(); im.alt = ''; im.decoding = 'async'; im.draggable = false; Object.assign(im.dataset, { z: tz, x: tx, y: ty });
        im.onload = () => { im.classList.add('is-on'); box.classList.add('has-tiles'); dirty = true; kick(); }; im.onerror = () => { im.dataset.bad = '1'; };
        im.src = TILE.replace('{z}', tz).replace('{x}', ((tx % n) + n) % n).replace('{y}', ty); tiles.set(k, im); tl.appendChild(im);
      }
      if (!im.classList.contains('is-on') && !im.dataset.bad) pend++;
      im.style.zIndex = 2; place(im);
    }
    for (const [k, im] of tiles) if (!want.has(k)) {
      if (pend && im.classList.contains('is-on') && Math.abs(im.dataset.z - tz) <= 2) { im.style.zIndex = 1; place(im); }
      else { im.remove(); tiles.delete(k); }
    }
  }

  /* Зам: дэлгэцэн дээр 1px-ээс ойр цэгийг алгасаж, үүргийн дагуу хажуу тийш зайлуулна */
  function screenPts(pts) {
    const out = []; let lx = 1e9, ly = 1e9;
    pts.forEach((p, i) => { const [x, y] = scr(p); if (i && i < pts.length - 1 && Math.abs(x - lx) + Math.abs(y - ly) < 1.2) return; out.push([x, y]); lx = x; ly = y; });
    return out;
  }
  function offsetD(sp, off) {
    let d = '';
    for (let i = 0; i < sp.length; i++) {
      const a = sp[Math.max(0, i - 1)], b = sp[Math.min(sp.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
      d += (i ? 'L' : 'M') + (sp[i][0] - dy / L * off).toFixed(1) + ' ' + (sp[i][1] + dx / L * off).toFixed(1);
    }
    return d;
  }
  function renderVec() {
    if (land) land.setAttribute('d', BORDER.length ? offsetD(screenPts(BORDER), 0) + 'Z' : '');
    for (const r of lines) { const d = offsetD(screenPts(r.pts), r.off); r.el.setAttribute('d', d); r.casing.setAttribute('d', d); if (r.over) for (const o of r.over) o.setAttribute('d', d); }
  }

  /* Аймгийн цэг ба нэр: чухлаас нь эхлэн байрлуулна; багтахгүй нэр нуугдана (томруулахад гарна) */
  function renderMarks() {
    const pos = marks.map((m) => scr(m.p));
    marks.forEach((m, i) => { m.el.style.transform = `translate3d(${pos[i][0].toFixed(1)}px,${pos[i][1].toFixed(1)}px,0)`; });
    const picked = (m) => m.el.classList.contains('is-picked');
    const capital = (m) => m.name === 'Улаанбаатар';
    const order = marks.map((m, i) => i).sort((i, j) => (picked(marks[j]) - picked(marks[i])) || (capital(marks[j]) - capital(marks[i])) || (marks[j].w - marks[i].w));
    const placed = [], dots = pos.map(([x, y]) => [x - 9, y - 9, x + 9, y + 9]);
    const over = (r, q) => r[0] < q[2] && r[2] > q[0] && r[1] < q[3] && r[3] > q[1];
    const blocked = (r) => r[0] < 4 || r[1] < 4 || r[2] > w - 4 || r[3] > h - 4 || placed.some((q) => over(r, q));
    const covers = (r, own) => dots.reduce((n, q, k) => n + (k !== own && over(r, q) ? 1 : 0), 0);
    for (const i of order) {
      const m = marks[i], [x, y] = pos[i], lw = m.lw, lh = m.lh, must = picked(m) || capital(m);
      let ok = null;
      if (must || m.w || v.z >= 5.2) {   /* холоос зөвхөн чиглэлтэй аймгийн нэр, ойртоход бүгд */
        /* баруун, зүүн, дээр, доор, дараа нь дөрвөн булан */
        const spots = [[x + 13, y - lh / 2], [x - 13 - lw, y - lh / 2], [x - lw / 2, y - 15 - lh], [x - lw / 2, y + 15],
          [x + 8, y - 8 - lh], [x + 8, y + 8], [x - 8 - lw, y - 8 - lh], [x - 8 - lw, y + 8]].map(([lx, ly]) => [lx, ly, lx + lw, ly + lh]);
        ok = spots.find((r) => !blocked(r) && !covers(r, i)) || null;
        if (!ok && must) {   /* сонгосон аймаг ба нийслэлийн нэрийг заавал харуулна: хамгийн цөөн цэг дардаг байрлалд */
          const free = spots.filter((r) => !blocked(r));
          ok = free.length ? free.reduce((a, r) => (covers(r, i) < covers(a, i) ? r : a)) : spots[0];
        }
      }
      m.label.classList.toggle('is-hidden', !ok);
      if (ok) { placed.push(ok); m.label.style.transform = `translate(${Math.round(ok[0] - x)}px,${Math.round(ok[1] - y)}px)`; }
    }
  }
  function measure() { for (const m of marks) { m.lw = m.label.offsetWidth || 80; m.lh = m.label.offsetHeight || 22; } dirty = true; kick(); }

  function kick() { if (!raf) raf = requestAnimationFrame(frame); }
  function frame(now) {
    raf = 0;
    if (anim) {
      const k = Math.min(1, (now - anim.t0) / anim.ms), e = k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2;
      v = { x: anim.a.x + (anim.b.x - anim.a.x) * e, y: anim.a.y + (anim.b.y - anim.a.y) * e, z: anim.a.z + (anim.b.z - anim.a.z) * e }; dirty = true;
      if (k >= 1) anim = null; else kick();
    }
    if (dirty) { dirty = false; renderTiles(); renderVec(); renderMarks(); box.dataset.z = v.z.toFixed(2); }
  }
  function hint(t) { hintEl.textContent = t; hintEl.classList.add('is-on'); clearTimeout(hintT); hintT = setTimeout(() => hintEl.classList.remove('is-on'), 1600); }

  /* Удирдлага */
  const ptrs = new Map(); let g = null, moved = 0, tap = { t: 0, x: 0, y: 0 }, hinted = false;
  const rel = (e) => { const r = box.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  function gesture() {
    const p = [...ptrs.values()];
    g = p.length ? { v: { ...v }, c: p.length > 1 ? [(p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2] : p[0], d: p.length > 1 ? Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]) : 0 } : null;
  }
  box.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button, a, .map-route') || (e.pointerType === 'mouse' && e.button)) return;   /* холбоос, товч өөрөө ажиллана */
    ptrs.set(e.pointerId, rel(e)); try { box.setPointerCapture(e.pointerId); } catch (x) { /* хуучин хөтөч */ }
    anim = null; moved = 0; gesture();
  });
  box.addEventListener('pointermove', (e) => {
    if (!ptrs.has(e.pointerId) || !g) return;
    ptrs.set(e.pointerId, rel(e)); const p = [...ptrs.values()];
    if (p.length > 1) {
      const c = [(p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2], z = cl(g.v.z + Math.log2(Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]) / Math.max(1, g.d)), zMin, ZMAX), W0 = Wz(g.v.z), W1 = Wz(z);
      v = clampV({ x: g.v.x + (g.c[0] - w / 2) / W0 - (c[0] - w / 2) / W1, y: g.v.y + (g.c[1] - h / 2) / W0 - (c[1] - h / 2) / W1, z }); moved = 99;
    } else {
      const dx = p[0][0] - g.c[0], dy = p[0][1] - g.c[1], W = Wz(g.v.z); moved = Math.max(moved, Math.abs(dx) + Math.abs(dy));
      if (moved > 3) box.classList.add('is-dragging');
      v = clampV({ x: g.v.x - dx / W, y: g.v.y - dy / W, z: g.v.z });
    }
    dirty = true; kick();
  });
  function up(e) {
    if (!ptrs.has(e.pointerId)) return;
    const was = ptrs.size; ptrs.delete(e.pointerId); box.classList.remove('is-dragging');
    if (e.type === 'pointercancel' && e.pointerType === 'touch' && was === 1 && !hinted) { hinted = true; hint('Газрын зургийг хоёр хуруугаар хөдөлгөнө'); }
    if (was === 1 && moved < 6 && e.type === 'pointerup' && e.pointerType !== 'mouse') {
      const [x, y] = rel(e), now = performance.now();
      if (now - tap.t < 320 && Math.hypot(x - tap.x, y - tap.y) < 30) { zoomAt(x, y, 1, 300); tap.t = 0; } else tap = { t: now, x, y };
    }
    gesture();
  }
  box.addEventListener('pointerup', up); box.addEventListener('pointercancel', up);
  box.addEventListener('dblclick', (e) => { if (e.target.closest('button, a, .map-route')) return; const [x, y] = rel(e); zoomAt(x, y, 1, 300); });
  box.addEventListener('wheel', (e) => {
    if (!(e.ctrlKey || e.metaKey || document.activeElement === box)) { hint('Томруулахдаа Ctrl дарж байгаад гүйлгэнэ'); return; }
    e.preventDefault(); const [x, y] = rel(e); zoomAt(x, y, -(e.deltaMode ? e.deltaY * 20 : e.deltaY) * 0.0022, 0);
  }, { passive: false });
  box.addEventListener('keydown', (e) => {
    if (e.target !== box) return;
    const st = 100 / Wz(v.z), k = e.key;
    if (k === 'ArrowLeft') go({ ...v, x: v.x - st }, 160); else if (k === 'ArrowRight') go({ ...v, x: v.x + st }, 160);
    else if (k === 'ArrowUp') go({ ...v, y: v.y - st }, 160); else if (k === 'ArrowDown') go({ ...v, y: v.y + st }, 160);
    else if (k === '+' || k === '=') zoomAt(w / 2, h / 2, 1, 250); else if (k === '-' || k === '_') zoomAt(w / 2, h / 2, -1, 250);
    else return;
    e.preventDefault();
  });
  document.getElementById('mapZoomIn').addEventListener('click', () => zoomAt(w / 2, h / 2, 1, 280));
  document.getElementById('mapZoomOut').addEventListener('click', () => zoomAt(w / 2, h / 2, -1, 280));
  document.getElementById('mapZoomAll').addEventListener('click', () => go(overview(), 500));

  function resize() {
    w = box.clientWidth || 1; h = box.clientHeight || 1;
    zMin = Math.max(1.5, Math.log2(Math.min((w - 88) / ((BOX[2] - BOX[0]) * TS), (h - 88) / ((BOX[3] - BOX[1]) * TS))) - 0.4);
    v = clampV(v); measure();
  }
  window.addEventListener('resize', resize);
  if (document.fonts) document.fonts.ready.then(measure);
  resize(); v = overview(); setLite(lite);

  return {
    set(l, ls, ms, t) { land = l; lines = ls; marks = ms; top = t; if (focusKey) focusKey = null; measure(); },   /* шинэ зар ирэхэд сонгосон чиглэл рүүгээ дахин тааруулна */
    labels: measure,
    /* Нэг замаар явдаг бусад чиглэл сонгосныг дардаг тул дээр нь давхар зурна. Шугамыг өөрийг нь зөөхгүй — Tab-ын дараалал, фокус хэвээр */
    raise() {
      top.textContent = '';
      for (const r of lines) {
        r.over = null;
        if (!r.el.classList.contains('is-picked')) continue;
        r.over = [['map-route-case', r.casing], ['map-route-over' + (r.el.classList.contains('map-route-request') ? ' is-request' : ''), r.el]]
          .map(([cls, from]) => top.appendChild(svgEl('path', { class: cls, fill: 'none', 'stroke-width': from.getAttribute('stroke-width') })));
      }
    },
    /* Аймаг, чиглэл сонгоход тэр рүү очно (хэрэглэгчийн үйлдлийн хариу). Анх ачаалахад хөдөлгөөнгүй */
    focus(pick) {
      const key = pick.quick ? 'quick' : pick.from || pick.to ? pick.from + '>' + pick.to : '';
      if (key === focusKey) { dirty = true; kick(); return; }
      focusKey = key;
      const a = toAimag(pick.from), b = toAimag(pick.to), at = (n) => (n ? [project(AIMAG_LONLAT[n])] : []);
      let pts = [];
      if (pick.quick) pts = roadBetween(...QUICK) || [];
      else if (pick.from && pick.to) pts = roadBetween(a, b) || [...at(a), ...at(b)];
      else if (key) { const mine = lines.filter((r) => pickMatches(r, pick)); pts = mine.length ? mine.flatMap((r) => r.pts) : at(a || b); }
      go(pts.length ? fit(pts, pts.length === 1 ? 6.4 : 8) : overview(), 650);
    }
  };
}

function initMap() {
  const svg = document.getElementById('mapSvg');
  if (!svg) return;
  mapView = createMapView();

  const box = document.getElementById('mapPicked');
  const notice = document.getElementById('mapStatus');
  const count = document.getElementById('mapCount');
  let data, pick = { from: '', to: '', quick: false };
  function choose(next) {
    pick = { from: '', to: '', quick: false, ...next };
    sel.value = toAimag(pick.from) || ''; destination.value = toAimag(pick.to) || '';
    render();
  }
  /* Зураг дээр дарсан аймаг: зөвхөн очих газраа сонгочихсон бол гарах аймаг нь болно, бусад үед шинээр эхэлнэ */
  const pickOnMap = (from, to) => choose({ from, to: to || (!pick.from && toAimag(pick.to) !== from ? pick.to : '') });
  const reset = () => { choose({}); sel.focus({ preventScroll: true }); };
  const pickAd = (ad) => {
    choose({ from: ad.from, to: ad.to });
    /* Жагсаалт шинээр үүсдэг тул гарын фокусыг дарсан зар дээр нь буцаана */
    const item = [...box.querySelectorAll('.map-item')].find((li) => li.dataset.adId === ad.id);
    if (item) item.querySelector('.map-route-choice').focus();
  };

  /* Жижиг дэлгэцэнд цэгт хуруу тааруулахад хэцүү — жагсаалтаас ч сонгоно */
  const sel = document.getElementById('mapAimag');
  const destination = document.getElementById('mapTo');
  for (const name of AIMAGS) {
    const opt = el('option', null, name);
    opt.value = name;
    sel.appendChild(opt);
    const end = el('option', null, name);
    end.value = name;
    destination.appendChild(end);
  }
  /* Аль нэгийг нь эхэлж сонгоно. Нэг аймгийг хоёуланд сонговол нөгөөг нь чөлөөлнө */
  const fromLists = (last, other) => { if (last.value && last.value === other.value) other.value = ''; choose({ from: sel.value, to: destination.value }); };
  sel.addEventListener('change', () => fromLists(sel, destination));
  destination.addEventListener('change', () => fromLists(destination, sel));
  document.getElementById('mapQuick').addEventListener('click', () => choose({ quick: !pick.quick }));
  function draw() { svg.textContent = ''; drawMap(svg, data.routes, pickOnMap); }   /* зөвхөн зар шинэчлэгдэхэд */
  function render() {
    markPicked(pick);
    document.getElementById('mapQuick').setAttribute('aria-pressed', String(pick.quick));
    box.textContent = ''; notice.textContent = '';
    box.setAttribute('aria-busy', String(data.state === 'loading'));
    if (data.state === 'loading') {
      count.textContent = 'Зар ачаалж байна';
      const skeleton = el('div', 'driver-skeleton', '');
      skeleton.setAttribute('aria-hidden', 'true');
      skeleton.appendChild(el('div', 'skel skel-line', ''));
      box.appendChild(skeleton);
      return;
    }
    if (data.state === 'error' || data.state === 'stale') {
      notice.appendChild(el('p', null, data.state === 'stale'
        ? 'Хуучин хадгалсан хуулбар: ' + Math.max(0, Math.floor((Date.now() - data.savedAt) / 60000)) + ' минутын өмнөх мэдээлэл. Одоогийн зар өөрчлөгдсөн байж болно.'
        : dbErrorMessage(data.error, 'Зар татаж чадсангүй. Дахин оролдоно уу.')));
      const retry = el('button', 'btn btn-ghost', 'Дахин оролдох');
      retry.type = 'button'; retry.addEventListener('click', load);
      notice.appendChild(retry);
    } else if (!data.saved) notice.textContent = 'Энэ хөтөчид хуулбар хадгалж чадсангүй. Холболт тасарвал мэдээллийг дахин татах шаардлагатай.';
    if (data.state === 'error') { count.textContent = 'Зарын тоо тодорхойгүй'; return; }
    renderPicked(pick, data, pickAd, reset);
  }
  async function load() {
    data = { ...collectRoutes([]), state: 'loading' }; draw(); render();
    data = await loadMapData(); draw(); render();
  }
  load();
}

document.addEventListener('DOMContentLoaded', initMap);

(() => {
  'use strict';

  const isClassic=kind=>kind==='chess'||kind==='dama';
  const files='abcdefgh',diagonal=[[-1,-1],[-1,1],[1,-1],[1,1]],straight=[[-1,0],[1,0],[0,-1],[0,1]];
  const adjacent=[...diagonal,...straight],knight=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
  const homeRooks={0:8,7:4,56:2,63:1};
  const type=piece=>piece.toLowerCase();
  const side=piece=>piece==='.'?-1:piece===type(piece)?1:0;
  const own=(piece,player)=>player?piece:piece.toUpperCase();
  const row=cell=>Math.floor(cell/8),column=cell=>cell%8;
  const at=(r,c)=>r>=0&&r<8&&c>=0&&c<8?r*8+c:-1;
  const offset=(cell,y,x)=>at(row(cell)+y,column(cell)+x);
  const dark=(cell,kind)=>(row(cell)+column(cell))%2===(kind==='dama'?0:1);
  const square=(cell,kind)=>kind==='dama'?String(row(cell)*4+Math.floor(column(cell)/2)+1):files[column(cell)]+(8-row(cell));

  function attacked(board,cell,by){
    for(const dx of [-1,1])if(board[offset(cell,by?-1:1,dx)]===own('p',by))return true;
    for(const [dy,dx] of knight)if(board[offset(cell,dy,dx)]===own('n',by))return true;
    for(const [dy,dx] of adjacent){
      for(let n=1;;n++){
        const target=offset(cell,dy*n,dx*n);
        if(target<0)break;
        const piece=board[target];
        if(piece==='.')continue;
        if(side(piece)===by){
          const letter=type(piece);
          if(letter==='q'||letter===(dy&&dx?'b':'r')||(n===1&&letter==='k'))return true;
        }
        break;
      }
    }
    return false;
  }
  const inCheck=(board,player)=>attacked(board,board.indexOf(own('k',player)),1-player);

  function chessBoardAfter(board,move){
    const next=[...board],piece=next[move.from];
    next[move.from]='.';
    if(move.capture>=0)next[move.capture]='.';
    if(move.rook){const [a,b]=move.rook;next[b]=next[a];next[a]='.';}
    next[move.to]=move.promotion?own(move.promotion,side(piece)):piece;
    return next;
  }

  function chessMoves(board,turn,rights,ep){
    const moves=[],forward=turn?1:-1;
    function add(from,to,extra={}){
      if(to<0||side(board[to])===turn||type(board[to])==='k')return;
      const move={from,to,path:[from,to],capture:board[to]==='.'?-1:to,...extra};
      const promotes=type(board[from])==='p'&&row(to)===(turn?7:0);
      for(const promotion of promotes?['q','r','b','n']:['']){
        const candidate={...move,promotion,token:square(from)+square(to)+promotion};
        if(!inCheck(chessBoardAfter(board,candidate),turn))moves.push(candidate);
      }
    }
    for(let from=0;from<64;from++){
      if(side(board[from])!==turn)continue;
      const piece=type(board[from]);
      if(piece==='p'){
        const one=offset(from,forward,0),two=offset(from,forward*2,0);
        if(board[one]==='.'){
          add(from,one);
          if(row(from)===(turn?1:6)&&board[two]==='.')add(from,two,{ep:one});
        }
        for(const dx of [-1,1]){
          const to=offset(from,forward,dx),capture=offset(from,0,dx);
          if(to>=0&&side(board[to])===1-turn)add(from,to);
          else if(to>=0&&to===ep&&board[to]==='.'&&board[capture]===own('p',1-turn))add(from,to,{capture,enPassant:true});
        }
        continue;
      }
      const directions=piece==='n'?knight:piece==='b'?diagonal:piece==='r'?straight:adjacent;
      const steps='nk'.includes(piece)?1:7;
      for(const [dy,dx] of directions){
        for(let n=1;n<=steps;n++){
          const to=offset(from,dy*n,dx*n);
          if(to<0)break;
          add(from,to);
          if(board[to]!=='.')break;
        }
      }
      if(piece!=='k'||from!==(turn?4:60)||inCheck(board,turn))continue;
      for(const dir of [-1,1]){
        const rook=from+(dir===1?3:-4),step=from+dir,to=from+2*dir;
        if(!(rights&homeRooks[rook])||board[rook]!==own('r',turn)||board[step]!=='.'||board[to]!=='.'||(dir===-1&&board[from-3]!=='.'))continue;
        if(inCheck(chessBoardAfter(board,{from,to:step,capture:-1}),turn))continue;
        add(from,to,{rook:[rook,step]});
      }
    }
    return moves;
  }

  function damaMoves(board,turn){
    const simple=[],captures=[];
    let best=[];
    for(let from=0;from<64;from++){
      const piece=board[from];
      if(side(piece)!==turn)continue;
      const king=type(piece)==='k';
      const directions=king?diagonal:diagonal.filter(([dy])=>dy===(turn?1:-1));
      const empty=[...board];empty[from]='.';
      function jump(cell,path,taken,kings){
        let next=false;
        for(const [dy,dx] of directions){
          const over=offset(cell,dy,dx),to=offset(cell,2*dy,2*dx);
          if(to<0||side(empty[over])!==1-turn||taken.includes(over)||empty[to]!=='.')continue;
          const crown=type(empty[over])==='k';
          if(crown&&!king)continue;
          next=true;
          jump(to,[...path,to],[...taken,over],[...kings,Number(crown)]);
        }
        if(next||!taken.length)return;
        const rank=[taken.length,Number(king),kings.reduce((a,b)=>a+b,0),...kings];
        const difference=rank.findIndex((value,i)=>value!==(best[i]??0));
        if(difference>=0&&rank[difference]<(best[difference]??0))return;
        if(difference>=0){captures.length=0;best=rank;}
        captures.push({from,to:cell,path,taken,token:path.join('-')});
      }
      jump(from,[from],[],[]);
      for(const [dy,dx] of directions){
        const to=offset(from,dy,dx);
        if(board[to]==='.')simple.push({from,to,path:[from,to],taken:[],token:from+'-'+to});
      }
    }
    return captures.length?captures:simple;
  }

  function chessMaterialDead(board){
    const other=board.flatMap((piece,cell)=>'.k'.includes(type(piece))?[]:[[type(piece),cell]]);
    if(other.some(([piece])=>!'bn'.includes(piece)))return false;
    if(other.length<=1)return true;
    return other.every(([piece,cell])=>piece==='b'&&dark(cell)===dark(other[0][1]));
  }

  function frozenPawns(board){
    // Removing both kings overestimates their freedom. If neither can reach a capture,
    // and no pawn can ever advance or capture, the position can never produce mate.
    const pawns=board.flatMap((piece,i)=>type(piece)==='p'?[i]:[]);
    if(!pawns.length||board.some(piece=>!'.pk'.includes(type(piece))))return false;
    const field=board.map(piece=>type(piece)==='k'?'.':piece);
    for(const i of pawns){
      const by=side(field[i]),dy=by?1:-1;
      if(field[offset(i,dy,0)]==='.'||[-1,1].some(dx=>{
        const hit=offset(i,dy,dx);
        return hit>=0&&side(field[hit])===1-by;
      }))return false;
    }
    for(const player of [0,1]){
      const reach=[board.indexOf(own('k',player))],seen=new Set(reach);
      for(const i of reach)for(const [dy,dx] of adjacent){
        const to=offset(i,dy,dx);
        if(to<0||seen.has(to)||side(field[to])===player||attacked(field,to,1-player))continue;
        if(side(field[to])===1-player)return false;
        seen.add(to);reach.push(to);
      }
    }
    return true;
  }

  function frozenPosition(board,turn,rights,ep,legal){
    const kingOnly=(field,moves)=>moves.every(move=>type(field[move.from])==='k'&&move.capture<0&&!move.rook);
    if(!kingOnly(board,legal)||!kingOnly(board,chessMoves(board,1-turn,rights,-1)))return false;
    const states=[[board,turn,rights,ep,legal]],seen=new Set();
    for(const [field,player,castling,passant,candidates] of states){
      const key=field.join('')+player+':'+castling+':'+passant;
      if(seen.has(key))continue;
      seen.add(key);
      if(seen.size>4096)return false;
      const moves=candidates??chessMoves(field,player,castling,passant);
      if(!kingOnly(field,moves)||!moves.length&&inCheck(field,player))return false;
      for(const move of moves)states.push([chessBoardAfter(field,move),1-player,castling&(player?3:12),-1]);
    }
    return true;
  }

  function inspect(kind,board,turn,rights=0,ep=-1,quiet=0,ply=0,seen=new Map(),last=null){
    const chess=kind==='chess';
    const legal=chess?chessMoves(board,turn,rights,ep):damaMoves(board,turn);
    const check=chess&&inCheck(board,turn);
    const key=board.join('')+turn+(chess?':'+rights+':'+(legal.some(move=>move.enPassant)?ep:-1):'');
    const repetitions=new Map(seen),repeat=(repetitions.get(key)||0)+1;
    repetitions.set(key,repeat);
    const result=!legal.length?(chess&&!check?{winner:-1,reason:'stalemate'}:{winner:1-turn,reason:chess?'mate':'blocked'}):
      chess&&(chessMaterialDead(board)||frozenPawns(board)||frozenPosition(board,turn,rights,ep,legal))?{winner:-1,reason:'dead'}:
      chess&&repeat>=5?{winner:-1,reason:'five'}:chess&&quiet>=150?{winner:-1,reason:'seventy-five'}:null;
    return {kind,board,turn,rights,ep,quiet,ply,legal,check,repetitions,repeat,last,result};
  }

  function start(kind){
    if(kind==='chess')return inspect(kind,Array.from('rnbqkbnrpppppppp'+'.'.repeat(32)+'PPPPPPPPRNBQKBNR'),0,15);
    const board=Array.from({length:64},(_,i)=>dark(i,'dama')?(row(i)<3?'p':row(i)>4?'P':'.'):'.');
    return inspect('dama',board,0);
  }

  function advance(position,token){
    if(position.result)return null;
    const move=position.legal.find(idea=>idea.token===token);
    if(!move)return null;
    const {kind,board,turn,rights,quiet,ply,repetitions}=position;
    const piece=type(board[move.from]),chess=kind==='chess';
    let facing=rights,next;
    const capture=chess?move.capture>=0:move.taken.length>0;
    if(chess){
      next=chessBoardAfter(board,move);
      if(piece==='k')facing&=turn?3:12;
      if(piece==='r')facing&=~(homeRooks[move.from]||0);
      if(capture&&type(board[move.capture])==='r')facing&=~(homeRooks[move.capture]||0);
    }else{
      next=[...board];next[move.from]='.';
      for(const cell of move.taken)next[cell]='.';
      const promotes=piece==='p'&&row(move.to)===(turn?7:0);
      next[move.to]=promotes?own('k',turn):board[move.from];
    }
    const reset=piece==='p'||capture;
    const updated=inspect(kind,next,1-turn,facing,move.ep??-1,reset?0:quiet+1,ply+1,reset||rights!==facing?new Map():repetitions,move);
    const label=chess?chessNotation(position,move,updated):move.path.map(cell=>square(cell,kind)).join(capture?'×':'–');
    updated.last={...move,label};
    return updated;
  }

  function chessNotation(position,move,next){
    const piece=type(position.board[move.from]),capture=move.capture>=0;
    const end=next.result?.reason==='mate'?'#':next.check?'+':'';
    if(move.rook)return (move.to>move.from?'O-O':'O-O-O')+end;
    const other=position.legal.filter(m=>m.from!==move.from&&m.to===move.to&&type(position.board[m.from])===piece);
    const name=piece==='p'?(capture?files[column(move.from)]:''):{n:'C',b:'A',r:'T',q:'D',k:'R'}[piece];
    const clarify=piece==='p'||!other.length?'':other.every(m=>column(m.from)!==column(move.from))?files[column(move.from)]:
      other.every(m=>row(m.from)!==row(move.from))?String(8-row(move.from)):square(move.from);
    const promotion=move.promotion?'='+({q:'D',r:'T',b:'A',n:'C'})[move.promotion]:'';
    return name+clarify+(capture?'×':'')+square(move.to)+promotion+end;
  }

  const canCount=position=>position.kind==='dama'&&position.board.includes('K')&&position.board.includes('k');
  const count=(position,since)=>since<0||!canCount(position)?0:Math.max(0,Math.min(position.quiet,position.ply-since));
  function claim(position){return position.repeat>=3?'three':position.kind==='chess'&&position.quiet>=100?'fifty':null;}
  function result(position,countAt){return position.result||(count(position,countAt)>=80?{winner:-1,reason:'forty'}:null);}
  function resign(position,player){
    const opponent=1-player,board=position.board;
    const hasMaterial=board.some(p=>side(p)===opponent&&type(p)!=='k');
    const draw=position.kind==='chess'&&(!hasMaterial||chessMaterialDead(board)||frozenPawns(board));
    return draw?{winner:-1,reason:'resign-dead'}:{winner:opponent,reason:'resign'};
  }

  globalThis.cosmicClassic={isClassic,start,advance,square,dark,canCount,count,claim,result,resign};
})();

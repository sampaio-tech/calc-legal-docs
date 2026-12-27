var On = true;
var Display;
var DecimalSwap;
var Stack = [0, 0, 0, 0];
var StackI = [0, 0, 0, 0];
var LastX = 0;
var LastXI = 0;
var Reg = new Array(66);
var DisableKeys;
var Entry;
var DigitEntry = false;
var NewDigitEntry;
var StackLift = false;
var OldStackLift, NewStackLift;
var DelayUpdate = 0;
var DisplayTimeout = 0;
var TemporaryDisplay = false;
var Shift = 0;
var Prefix;
var OldPrefix;
var LcdDisplay;
var DisplayMode = 1; // 1=FIX 2=SCI 3=ENG
var DisplayDigits = 4;
var FullCircle = 360;
var TrigFactor = Math.PI / 180;
var Flags = [false, false, false, false, false, false, false, false, false, false];
var User = false;
var Prgm = false;
var Program = [null];
let programBytes = 0;
function programRegisters() {
    return Math.ceil(programBytes / 7);
}

function instructionBytes(instruction) {
    const [prefix, operation, operand] = instruction.info.keys;
    const [input, user] = instruction.input;
    if (prefix === 42) {
        if (operation === 21) return Number.isInteger(operand) ? 1 : 2;
        if ([4, 5, 6].includes(operation)) return operand >= 2 && operand < 20 ? 2 : 1;
        return [7, 8, 9, 10, 16, 20].includes(operation) ? 2 : 1;
    }
    if (prefix === 22 && !Number.isInteger(operation)) return 2;
    if (prefix === 43 && [4, 5, 6].includes(operation)) return 2;
    if (prefix === 44 || prefix === 45) {
        if (operand !== undefined && [10, 20, 30, 40].includes(operation)) return 2;
        if (prefix === 44 && operand !== undefined && operation === 16) return 2;
        if (input.endsWith('gc') || (user && input.length === 2 && 'qE)^\\c'.includes(input[1]))) return 2;
    }
    return 1;
}

function numericLabel(digit, divisor) {
    return divisor === 1 ? Number(digit) : '.' + digit;
}

var PC = 0;
var Running = false;
var RunTimer = null;
var BlinkOn = false;
var Blinker = null;
var ReturnStack = [];
var Result = 0;

var MAX = 9.999999999e99;
var MAX_MAG = 99;

var OpcodeIndex = {'/':10, '*':20, '-':30, '+':40};

function CalcError(n) {
    this.name = "CalcError";
    this.message = "Error " + n;
    this.code = n;
}

function OpcodeInfo(keys, defn, programmable, user) {
    this.keys = keys;
    this.defn = defn;
    this.programmable = programmable !== false;
    this.user = user;
}

var OpSqrt      = new OpcodeInfo([11],      op_sqrt);
var OpA         = new OpcodeInfo([42,11],   op_A);
var OpX2        = new OpcodeInfo([43,11],   op_x2);
var OpEx        = new OpcodeInfo([12],      op_ex);
var OpB         = new OpcodeInfo([42,12],   op_B);
var OpLn        = new OpcodeInfo([43,12],   op_ln);
var Op10x       = new OpcodeInfo([13],      op_10x);
var OpC         = new OpcodeInfo([42,13],   op_C);
var OpLog       = new OpcodeInfo([43,13],   op_log);
var OpYx        = new OpcodeInfo([14],      op_yx);
var OpD         = new OpcodeInfo([42,14],   op_D);
var OpPct       = new OpcodeInfo([43,14],   op_pct);
var Op1x        = new OpcodeInfo([15],      op_1x);
var OpE         = new OpcodeInfo([42,15],   op_E);
var OpDpct      = new OpcodeInfo([43,15],   op_dpct);
var OpChs       = new OpcodeInfo([16],      op_chs);
//var OpMatrix
var OpAbs       = new OpcodeInfo([43,16],   op_abs);
var Op7         = new OpcodeInfo([7],       function() { op_input('7'); });
//var OpFix
var OpDeg       = new OpcodeInfo([43,7],    op_deg);
var Op8         = new OpcodeInfo([8],       function() { op_input('8'); });
//var OpSci
var OpRad       = new OpcodeInfo([43,8],    op_rad);
var Op9         = new OpcodeInfo([9],       function() { op_input('9'); });
//var OpEng
var OpGrd       = new OpcodeInfo([43,9],    op_grd);
var OpDiv       = new OpcodeInfo([10],      op_div);
//var OpSolve
var OpLe        = new OpcodeInfo([43,10],   op_le);
var OpSst       = new OpcodeInfo([21],      op_sst, false);
//var OpLbl
var OpBst       = new OpcodeInfo([43,21],   op_bst, false);
//var OpGto
//var OpHyp
//var OpAhyp
var OpSin       = new OpcodeInfo([23],      op_sin);
//var OpDim
var OpAsin      = new OpcodeInfo([43,23],   op_asin);
var OpCos       = new OpcodeInfo([24],      op_cos);
var OpIndex     = new OpcodeInfo([42,24],   op_index, false);
var OpAcos      = new OpcodeInfo([43,24],   op_acos);
var OpTan       = new OpcodeInfo([25],      op_tan);
var OpI         = new OpcodeInfo([42,25],   op_I);
var OpAtan      = new OpcodeInfo([43,25],   op_atan);
var OpEex       = new OpcodeInfo([26],      op_eex);
//var OpResult
var OpPi        = new OpcodeInfo([43,26],   op_pi);
var Op4         = new OpcodeInfo([4],       function() { op_input('4'); });
//var OpXchg
//var OpSf
var Op5         = new OpcodeInfo([5],       function() { op_input('5'); });
//var OpDse       = new OpcodeInfo([42,5],    op_dse);
//var OpCf
var Op6         = new OpcodeInfo([6],       function() { op_input('6'); });
//var OpIsg       = new OpcodeInfo([42,6],    op_isg);
//var OpFtest
var OpMul       = new OpcodeInfo([20],      op_mul);
//var OpIntegrate
var OpEq        = new OpcodeInfo([43,20],   op_eq);
var OpRs        = new OpcodeInfo([31],      op_rs);
var OpPse       = new OpcodeInfo([42,31],   op_pse);
var OpPr        = new OpcodeInfo([43,31],   op_pr, false);
//var OpGsb
var OpClearStat = new OpcodeInfo([42,32],   op_clear_stat);
var OpRtn       = new OpcodeInfo([43,32],   op_rtn);
var OpRoll      = new OpcodeInfo([33],      op_roll);
var OpClearPrgm = new OpcodeInfo([42,33],   op_clear_prgm, false);
var OpRollup    = new OpcodeInfo([43,33],   op_rollup);
var OpXy        = new OpcodeInfo([34],      op_xy);
var OpClearReg  = new OpcodeInfo([42,34],   op_clear_reg);
var OpRnd       = new OpcodeInfo([43,34],   op_rnd);
var OpBack      = new OpcodeInfo([35],      op_back, false);
var OpClearPrefix=new OpcodeInfo([42,35],   op_clear_prefix, false);
var OpClx       = new OpcodeInfo([43,35],   op_clx);
var OpEnter     = new OpcodeInfo([36],      op_enter);
var OpRand      = new OpcodeInfo([42,36],   op_rand);
var OpLastx     = new OpcodeInfo([43,36],   op_lastx);
var Op1         = new OpcodeInfo([1],       function() { op_input('1'); });
var OpToR       = new OpcodeInfo([42,1],    op_to_r);
var OpToP       = new OpcodeInfo([43,1],    op_to_p);
var Op2         = new OpcodeInfo([2],       function() { op_input('2'); });
var OpToHms     = new OpcodeInfo([42,2],    op_to_hms);
var OpToH       = new OpcodeInfo([43,2],    op_to_h);
var Op3         = new OpcodeInfo([3],       function() { op_input('3'); });
var OpToRad     = new OpcodeInfo([42,3],    op_to_rad);
var OpToDeg     = new OpcodeInfo([43,3],    op_to_deg);
var OpSub       = new OpcodeInfo([30],      op_sub);
var OpReIm      = new OpcodeInfo([42,30],   op_re_im);
//var OpTest
var OpOn        = new OpcodeInfo([41],      op_on, false);
//var OpSto
var OpFrac      = new OpcodeInfo([42,44],   op_frac);
var OpInt       = new OpcodeInfo([43,44],   op_int);
//var OpRcl
var OpUser      = new OpcodeInfo([42,46],   op_user, false);
var OpMem       = new OpcodeInfo([43,46],   op_mem, false);
var Op0         = new OpcodeInfo([0],       function() { op_input('0'); });
var OpFact      = new OpcodeInfo([42,0],    op_fact);
var OpMean      = new OpcodeInfo([43,0],    op_mean);
var OpDot       = new OpcodeInfo([48],      function() { op_input('.'); });
var OpYhat      = new OpcodeInfo([42,48],   op_yhat);
var OpS         = new OpcodeInfo([43,48],   op_s);
var OpSum       = new OpcodeInfo([49],      op_sum);
var OpLr        = new OpcodeInfo([42,49],   op_lr);
var OpSumsub    = new OpcodeInfo([43,49],   op_sumsub);
var OpAdd       = new OpcodeInfo([40],      op_add);
var OpPyx       = new OpcodeInfo([42,40],   op_Pyx);
var OpCyx       = new OpcodeInfo([43,40],   op_Cyx);

function _(x) { return function(k) { return new Opcode(x); }; }

var CharTable = {
    'q': [_(OpSqrt), _(OpA), _(OpX2)],
    'E': [_(OpEx), _(OpB), _(OpLn)],
    ')': [_(Op10x), _(OpC), _(OpLog)],
    '^': [_(OpYx), _(OpD), _(OpPct)],
    '\\':[_(Op1x), _(OpE), _(OpDpct)],
    '_': [_(OpChs), decode_matrix, _(OpAbs)],
    '7': [_(Op7), decode_fix, _(OpDeg)],
    '8': [_(Op8), decode_sci, _(OpRad)],
    '9': [_(Op9), decode_eng, _(OpGrd)],
    '/': [_(OpDiv), decode_solve, _(OpLe)],
    'T': [_(OpSst), decode_lbl, _(OpBst)],
    'G': [decode_gto, decode_hyp, decode_ahyp],
    's': [_(OpSin), decode_dim, _(OpAsin)],
    'c': [_(OpCos), _(OpIndex), _(OpAcos)],
    't': [_(OpTan), _(OpI), _(OpAtan)],
    'e': [_(OpEex), decode_result, _(OpPi)],
    '4': [_(Op4), decode_xchg, decode_sf],
    '5': [_(Op5), decode_dse, decode_cf],
    '6': [_(Op6), decode_isg, decode_ftest],
    '*': [_(OpMul), decode_integrate, _(OpEq)],
    'P': [_(OpRs), _(OpPse), _(OpPr)],
    'U': [decode_gsb, _(OpClearStat), _(OpRtn)],
    'r': [_(OpRoll), _(OpClearPrgm), _(OpRollup)],
    'x': [_(OpXy), _(OpClearReg), _(OpRnd)],
    '\b': [_(OpBack), _(OpClearPrefix), _(OpClx)],
    '\r': [_(OpEnter), _(OpRand), _(OpLastx)],
    '\n': [_(OpEnter), _(OpRand), _(OpLastx)],
    '1': [_(Op1), _(OpToR), _(OpToP)],
    '2': [_(Op2), _(OpToHms), _(OpToH)],
    '3': [_(Op3), _(OpToRad), _(OpToDeg)],
    '-': [_(OpSub), _(OpReIm), decode_test],
    '\x1b': [_(OpOn), _(OpOn), _(OpOn)],
    'f': [decode_f, decode_f, decode_f],
    'g': [decode_g, decode_g, decode_g],
    'S': [decode_sto, _(OpFrac), _(OpInt)],
    'R': [decode_rcl, _(OpUser), _(OpMem)],
    '0': [_(Op0), _(OpFact), _(OpMean)],
    '.': [_(OpDot), _(OpYhat), _(OpS)],
    ';': [_(OpSum), _(OpLr), _(OpSumsub)],
    '+': [_(OpAdd), _(OpPyx), _(OpCyx)],
    ' ': _(OpEnter),
    '!': _(OpFact),
    '@': _(OpX2),
    '%': _(OpPct),
    'A': _(OpA),
    'B': _(OpB),
    'C': _(OpC),
    'D': _(OpD),
    'L': _(OpLastx),
    'a': _(OpAbs),
    'i': _(OpInt),
    'I': _(OpI),
    'l': _(OpLn),
    'p': _(OpPi),
    '\x12': _(OpRand)
};

var KeyTable = [
    ['q', 'E', ')', '^', '\\','_', '7', '8', '9', '/'],
    ['T', 'G', 's', 'c', 't', 'e', '4', '5', '6', '*'],
    ['P', 'U', 'r', 'x', '\b','\r','1', '2', '3', '-'],
    ['\x1b', 'f', 'g', 'S', 'R', '\r','0', '.', ';', '+']
];
var ExtraKeyTable = [
    [3, 6, -1, '!'],
    [0, 0,  1, '@'],
    [0, 3,  1, '%'],
    [0, 0, -1, 'A'],
    [0, 1, -1, 'B'],
    [0, 2, -1, 'C'],
    [0, 3, -1, 'D'],
    [3, 5,  1, 'L'],
    [0, 5,  1, 'a'],
    [3, 3,  1, 'i'],
    [1, 4, -1, 'I'],
    [0, 1,  1, 'l'],
    [1, 5,  1, 'p']
];

function sign(x) {
    if (x === 0) {
        return 0;
    }
    return (x > 0) ? 1 : -1;
}

function sin_drg_mode(x) {
    if (FullCircle === 360 || FullCircle === 400) {
        // check for exact values in deg/grad mode to avoid roundoff errors
        var t = Math.abs(x % FullCircle);
        if (t === 0 || t === FullCircle/2) {
            return 0;
        }
    }
    return Math.sin(x * TrigFactor);
}

function cos_drg_mode(x) {
    if (FullCircle === 360 || FullCircle === 400) {
        // check for exact values in deg/grad mode to avoid roundoff errors
        var t = Math.abs(x % FullCircle);
        if (t === FullCircle/4 || t === FullCircle*3/4) {
            return 0;
        }
    }
    return Math.cos(x * TrigFactor);
}

function tan_drg_mode(x) {
    if (FullCircle === 360 || FullCircle === 400) {
        // check for exact values in deg/grad mode to avoid roundoff errors
        var t = Math.abs(x % FullCircle);
        if (t === 0 || t === FullCircle/2) {
            return 0;
        }
        if (t === FullCircle/4 || t === FullCircle*3/4) {
            Flags[9] = true;
            return MAX;
        }
    }
    return Math.tan(x * TrigFactor);
}

function sinh(x) {
    return Math.sinh(x);
}

function cosh(x) {
    return Math.cosh(x);
}

function tanh(x) {
    return Math.tanh(x);
}

function Complex(re, im) {
    this.re = re;
    this.im = im;

    this.acos = function() {
        var s1 = new Complex(1 - this.re, -this.im).sqrt();
        var s2 = new Complex(1 + this.re, this.im).sqrt();
        var r1 = 2 * Math.atan2(s1.re, s2.re);
        var i1 = (s2.re*s1.im) - (s2.im*s1.re);
        i1 = sign(i1) * Math.log(Math.abs(i1) + Math.sqrt(i1*i1 + 1));
        return new Complex(r1, i1);
    };

    this.acosh = function() {
        var s1 = new Complex(this.re - 1, this.im).sqrt();
        var s2 = new Complex(this.re + 1, this.im).sqrt();
        var r1 = (s1.re*s2.re) + (s1.im*s2.im);
        r1 = sign(r1) * Math.log(Math.abs(r1) + Math.sqrt(r1*r1 + 1));
        var i1 = 2 * Math.atan2(s1.im, s2.re);
        return new Complex(r1, i1);
    };

    this.abs = function() {
        return Math.sqrt(this.re*this.re + this.im*this.im);
    };

    this.add = function(that) {
        return new Complex(this.re + that.re, this.im + that.im);
    };

    this.arg = function() {
        return Math.atan2(this.im, this.re);
    };

    this.asin = function() {
        var s1 = new Complex(1 + this.re, this.im).sqrt();
        var s2 = new Complex(1 - this.re, -this.im).sqrt();
        var r1 = (s1.re*s2.im) - (s2.re*s1.im);
        r1 = sign(r1) * Math.log(Math.abs(r1) + Math.sqrt(r1*r1 + 1));
        var i1 = Math.atan2(this.re, (s1.re*s2.re) - (s1.im*s2.im));
        return new Complex(i1, -r1);
    };

    this.asinh = function() {
        var s1 = new Complex(1 + this.im, -this.re).sqrt();
        var s2 = new Complex(1 - this.im, this.re).sqrt();
        var r1 = (s1.re * s2.im) - (s2.re * s1.im);
        r1 = sign(r1) * Math.log(Math.abs(r1) + Math.sqrt(r1 * r1 + 1));
        var i1 = Math.atan2(this.im, (s1.re * s2.re) - (s1.im * s2.im));
        return new Complex(r1, i1);
    };

    this.atan = function() {
        if (this.re === 0 && Math.abs(this.im) === 1) {
            Flags[9] = true;
            return new Complex(0, sign(this.im) * MAX);
        }
        var rsign = 1;
        if (this.re === 0 && Math.abs(this.im) > 1) {
            rsign = -1;
        }
        var u = Complex.i.add(this).div(Complex.i.sub(this));
        var w = u.log();
        return new Complex(rsign * -w.im/2, w.re/2);
    };

    this.atanh = function() {
        if (this.im === 0 && Math.abs(this.re) === 1) {
            Flags[9] = true;
            return sign(this.re) * MAX;
        }
        var u = Complex.one.add(this).div(Complex.one.sub(this)).log();
        return new Complex(u.re/2, u.im/2);
    };

    this.cos = function() {
        return new Complex(Math.cos(this.re)*cosh(this.im), -Math.sin(this.re)*sinh(this.im));
    };

    this.cosh = function() {
        return new Complex(cosh(this.re)*Math.cos(this.im), sinh(this.re)*Math.sin(this.im));
    };

    this.div = function(that) {
        var d = that.re*that.re + that.im*that.im;
        return new Complex((this.re*that.re + this.im*that.im) / d, (this.im*that.re - this.re*that.im) / d);
    };

    this.exp = function() {
        var r = Math.exp(this.re);
        return new Complex(r * Math.cos(this.im), r * Math.sin(this.im));
    };

    this.exp10 = function() {
        var r = Math.pow(10, this.re);
        var t = this.im * Math.LN10;
        return new Complex(r * Math.cos(t), r * Math.sin(t));
    };

    this.inv = function() {
        var d = this.re*this.re + this.im*this.im;
        return new Complex(this.re/d, -this.im/d);
    };

    this.log = function() {
        return new Complex(Math.log(this.re*this.re + this.im*this.im)/2, this.arg());
    };

    this.log10 = function() {
        var u = this.log();
        return new Complex(u.re / Math.LN10, u.im / Math.LN10);
    };

    this.mul = function(that) {
        return new Complex(this.re * that.re - this.im * that.im, this.re * that.im + this.im * that.re);
    };

    this.pow = function(that) {
        var p = this.arg();
        var a = this.abs();
        var r = Math.pow(a, that.re) * Math.exp(-that.im * p);
        var t = that.re * p + that.im * Math.log(a);
        return new Complex(r * Math.cos(t), r * Math.sin(t));
    };

    this.sin = function() {
        return new Complex(Math.sin(this.re)*cosh(this.im), Math.cos(this.re)*sinh(this.im));
    };

    this.sinh = function() {
        return new Complex(sinh(this.re)*Math.cos(this.im), cosh(this.re)*Math.sin(this.im));
    };

    this.sub = function(that) {
        return new Complex(this.re - that.re, this.im - that.im);
    };

    this.sqrt = function() {
        var a = this.abs();
        return new Complex(Math.sqrt((this.re + a) / 2), (this.im < 0 ? -1 : 1) * Math.sqrt((-this.re + a) / 2));
    };

    this.square = function() {
        return new Complex(this.re*this.re - this.im*this.im, 2*this.re*this.im);
    };

    this.tan = function() {
        var u = new Complex(Math.tan(this.re), tanh(this.im));
        return u.div(new Complex(1, -u.re*u.im));
    };

    this.tanh = function() {
        var u = new Complex(tanh(this.re), Math.tan(this.im));
        return u.div(new Complex(1, u.re*u.im));
    };

    this.toString = function() {
        return "(" + this.re + "," + this.im + ")";
    };
}

Complex.one = new Complex(1, 0);
Complex.i = new Complex(0, 1);

var A = 0;
var B = 1;
var C = 2;
var D = 3;
var E = 4;

function Mat() {
    if (typeof arguments[0] === "number") checkSize(arguments[0], arguments[1]);
    if (typeof(arguments[0]) === "number" && typeof(arguments[1]) === "number") {
        this.rows = arguments[0];
        this.cols = arguments[1];
        this.m = new Matrix(this.rows, this.cols, arguments[2]);
    } else if (typeof(arguments[0]) === "object") {
        this.m = arguments[0];
        this.rows = this.m.getRowDimension();
        this.cols = this.m.getColumnDimension();
    }

    this.complex2 = function() {
        var r = new Matrix(this.rows, this.cols*2);
        for (var i = 0; i < this.rows; i++) {
            checkBudget();
            for (var j = 0; j < this.cols; j++) {
                checkBudget();
                r.set(i, j, this.m.get(i, j));
                if (i < this.rows/2) {
                    r.set(this.rows/2+i, this.cols+j, this.m.get(i, j));
                } else {
                    r.set(i-this.rows/2, this.cols+j, -this.m.get(i, j));
                }
            }
        }
        return new Mat(r);
    };

    this.complex3 = function() {
        return new Mat(this.m.getMatrix(0, this.rows-1, 0, this.cols/2-1));
    };

    this.copy = function() {
        return new Mat(this.m.copy());
    };

    this.det = function() {
        return this.m.det();
    };

    this.get = function(row, col) {
        return this.m.get(row-1, col-1);
    };

    this.inverse = function() {
        if (this.rows !== this.cols) return new Mat(this.m.inverse());
        const decomposition = this.m.lu();
        const values = this.m.getArray();
        decomposition.LU.forEach((row, column) => {
            if (row[column] !== 0) return;
            const largest = values.reduce((scale, source) => Math.max(scale, Math.abs(source[column])), 0);
            const exponent = largest === 0 ? -99 : Math.max(-99, log10int(largest) - 10);
            row[column] = Math.pow(10, exponent);
        });
        return new Mat(decomposition.solve(Matrix.identity(this.rows, this.cols)));
    };

    this.minus = function(B) {
        return new Mat(this.m.minus(B.m));
    };

    this.norm = function() {
        return this.m.normInf();
    };

    this.normF = function() {
        return this.m.normF();
    };

    this.partition = function() {
        var r = new Matrix(this.rows*2, this.cols/2);
        for (var i = 0; i < this.rows; i++) {
            checkBudget();
            for (var j = 0; j < this.cols; j += 2) {
                checkBudget();
                r.set(i, j/2, this.m.get(i, j));
                r.set(this.rows+i, j/2, this.m.get(i, j+1));
            }
        }
        return new Mat(r);
    };

    this.plus = function(B) {
        return new Mat(this.m.plus(B.m));
    };

    this.residual = function(Y, X) {
        return new Mat(this.m.minus(Y.m.times(X.m)));
    };

    this.set = function(row, col, value) {
        this.m.set(row-1, col-1, value);
    };

    this.times = function(B) {
        return new Mat(this.m.times(B.m));
    };

    this.timesScalar = function(s) {
        return new Mat(this.m.timesScalar(s));
    };

    this.transpose = function() {
        return new Mat(this.m.transpose());
    };

    this.toString = function() {
        return "<Mat " + this.rows + "," + this.cols + ">";
    };

    this.unpartition = function() {
        var r = new Matrix(this.rows/2, this.cols*2);
        for (var i = 0; i < this.rows/2; i++) {
            checkBudget();
            for (var j = 0; j < this.cols; j++) {
                checkBudget();
                r.set(i, j*2, this.m.get(i, j));
                r.set(i, j*2+1, this.m.get(this.rows/2+i, j));
            }
        }
        return new Mat(r);
    };
}

var g_Matrix = [new Mat(0, 0),
                new Mat(0, 0),
                new Mat(0, 0),
                new Mat(0, 0),
                new Mat(0, 0)];

function Descriptor(label) {
    this.label = label;

    this.toString = function() {
        return "<Descriptor " + this.label + " (" + g_Matrix[this.label].rows + "," + g_Matrix[this.label].cols + ")>";
    };
}

function Opcode(info, fn) {
    this.info = info;
    this.fn = fn;

    this.exec = function() {
        OldStackLift = StackLift;
        NewDigitEntry = false;
        NewStackLift = true;
        try {
            if (this.fn === undefined) {
                this.info.defn();
            } else {
                this.fn();
            }
        } finally {
            DigitEntry = NewDigitEntry;
            StackLift = NewStackLift;
            if (DigitEntry) {
                if (Entry.length > 0 && Entry.charAt(Entry.length-1) === 'e') {
                    Entry += "0";
                }
                Stack[0] = Number(Entry);
            }
        }
    };
}

function trunc(x) {
    if (x < 0) {
        return -Math.floor(-x);
    } else {
        return Math.floor(x);
    }
}

function log10int(x) {
    var mag = 0;
    x = Math.abs(x);
    if (x >= 1) {
        while (x >= 10) {
            checkBudget();
            mag++;
            x /= 10;
        }
    } else if (x > 0) {
        while (x < 1) {
            checkBudget();
            mag--;
            x *= 10;
        }
    }
    return mag;
}

function update_lcd(s) {
    LcdDisplay = s;
    Display.clear_digits();
    if (!On) {
        return;
    }
    if (Flags[9] && !BlinkOn) {
        return;
    }
    var eex = null;
    var d = 0;
    for (var i = 0; i < s.length; i++) {
        checkBudget();
        var c = s.charAt(i);
        if ((c >= '0' && c <= '9') || (c >= 'A' && c <= 'E') || c === 'o' || c === 'r' || c === 'u') {
            if (eex !== null) {
                eex = eex * 10 + c.charCodeAt(0) - "0".charCodeAt(0);
                var t = sprintf("%02d", eex);
                Display.set_digit(8, t.charAt(0));
                Display.set_digit(9, t.charAt(1));
            } else if (d < 10) {
                Display.set_digit(d, c);
                d++;
            }
        } else if (c === '.') {
            Display.set_decimal(d-1);
        } else if (c === ',') {
            Display.set_comma(d-1);
        } else if (c === '-') {
            if (eex !== null) {
                Display.set_digit(7, "-");
            } else if (d > 0) {
                Display.set_digit(d, "-");
                d++;
            } else {
                Display.set_neg();
            }
        } else if (c === 'e') {
            eex = 0;
            d = 9;
            Display.clear_digit(7);
            Display.set_digit(8, "0");
            Display.set_digit(9, "0");
        } else if (c === ' ') {
            d++;
        }
    }
}

function insert_commas(s) {
    var sign = "";
    if (s.charAt(0) === "-") {
        sign = s.charAt(0);
        s = s.substr(1);
    }
    var d = s.indexOf(".");
    if (d < 0) {
        d = s.indexOf("e");
        if (d < 0) {
            d = s.length;
        }
    }
    while (true) {
        checkBudget();
        d -= 3;
        if (d <= 0) {
            break;
        }
        s = s.substr(0, d) + "," + s.substr(d);
    }
    if (DecimalSwap) {
        for (var i = 0; i < s.length; i++) {
            checkBudget();
            if (s.charAt(i) === ".") {
                s = s.substr(0, i) + "," + s.substr(i+1);
            } else if (s.charAt(i) === ",") {
                s = s.substr(0, i) + "." + s.substr(i+1);
            }
        }
    }
    return sign + s;
}

function format_fix(value) {
    const [mantissa, power] = value.toExponential().split('e');
    const places = Math.min(DisplayDigits, 9 - Math.max(0, Number(power)));
    const digits = Math.round(Number(mantissa + 'e' + (Number(power) + places))).toString().padStart(places + 1, '0');
    const boundary = digits.length - places;
    return insert_commas(digits.slice(0, boundary) + '.' + digits.slice(boundary, 10));
}

function formatExponent(value, engineering) {
    const places = DisplayDigits;
    const [mantissa, power] = value.toExponential().split('e');
    let exponent = Number(power);
    const scaled = Number(mantissa + 'e' + places);
    let rounded = Math.round(scaled);
    if (rounded >= Math.pow(10, places + 1)) {
        if (exponent >= MAX_MAG) {
            const limited = Math.min(9999999, Math.round(value / 1e93)).toString();
            return limited[0] + '.' + limited.slice(1) + 'e99';
        }
        exponent++;
        rounded /= 10;
    }
    const shift = engineering ? ((exponent % 3) + 3) % 3 : 0;
    const boundary = shift + 1;
    const digits = rounded.toString().padStart(places + 1, '0').slice(0, 7).padEnd(boundary, '0');
    return digits.slice(0, boundary) + '.' + digits.slice(boundary) + 'e' + (exponent - shift);
}

function update_display_num(n) {
    if (n instanceof Descriptor) {
        update_lcd(sprintf("%c    %2d %2d",
            "A".charCodeAt(0) + n.label,
            g_Matrix[n.label].rows,
            g_Matrix[n.label].cols));
    } else {
        if (n > MAX) {
            n = MAX;
            Flags[9] = true;
        } else if (n < -MAX) {
            n = -MAX;
            Flags[9] = true;
        }
        var s = n.toString();
        var mag = log10int(n);
        var sign = "";
        if (n < 0) {
            n = -n;
            sign = "-";
        }
        var dm = DisplayMode;
        if (dm === 1 && (mag >= 10 || (n !== 0 && n < Number("5e-" + (DisplayDigits + 1))))) {
            dm = 2;
        }
        switch (dm) {
        case 1:
            s = format_fix(n);
            break;
        case 2:
            s = formatExponent(n, false);
            break;
        case 3:
            s = formatExponent(n, true);
            break;
        }
        update_lcd(sign + s);
    }
}

function programLine(position) {
    var s = sprintf("%03d-", position);
    if (position > 0) {
        if (Program[position].info.user) {
            s = s.substr(0, 3) + "u";
        }
        var keys = Program[position].info.keys;
        switch (keys.length) {
            case 1:
                s += sprintf("    %2d", keys[0]);
                break;
            case 2:
                if (Math.floor(keys[1]) === keys[1]) {
                    s += sprintf(" %2d %2d", keys[0], keys[1]);
                } else {
                    s += sprintf(" %2d  .%d", keys[0], keys[1]*10);
                }
                break;
            case 3:
                if (Math.floor(keys[2]) === keys[2]) {
                    s += sprintf("%2d,%2d,%2d", keys[0], keys[1], keys[2]);
                } else {
                    s += sprintf("%2d,%2d,.%d", keys[0], keys[1], keys[2]*10);
                }
                break;
        }
    }
    return s;
}

function update_display() {
    if (Prgm) {
        update_lcd(programLine(PC));
    } else {
        if (DigitEntry) {
            if (Entry !== "") {
                update_lcd(insert_commas(Entry));
            } else {
                update_display_num(0);
            }
        } else {
            update_display_num(Stack[0]);
        }
    }
    Display.set_complex(Flags[8]);
    Display.set_prgm(Prgm);
    if (Flags[9]) {
        if (Blinker === null) {
            Blinker = setInterval(function() {
                BlinkOn = !BlinkOn;
                update_display();
            }, 300);
        }
    } else {
        if (Blinker !== null) {
            clearInterval(Blinker);
            Blinker = null;
        }
    }
}

function push(x, forcelift) {
    if (forcelift || StackLift) {
        Stack[3] = Stack[2]; StackI[3] = StackI[2];
        Stack[2] = Stack[1]; StackI[2] = StackI[1];
        Stack[1] = Stack[0]; StackI[1] = StackI[0];
    }
    Stack[0] = x;
    StackI[0] = 0;
    StackLift = true;
}

function fill(x) {
    for (var i in Stack) {
        checkBudget();
        Stack[i] = x;
    }
}

function realResult(value, allowOverflow) {
    if (Number.isNaN(value) || (!allowOverflow && !Number.isFinite(value))) {
        throw new CalcError(0);
    }
    if (Math.abs(value) > MAX) {
        Flags[9] = true;
        return Math.sign(value) * MAX;
    }
    return Math.abs(value) < 1e-99 ? 0 : value;
}

function unop(f, allowOverflow = false) {
    LastX = Stack[0];
    LastXI = StackI[0];
    Stack[0] = realResult(f(Stack[0]), allowOverflow);
    if (numericalRoutines.has(solveEquation)) Stack[0] = solverNumber(Stack[0]);
}

function binop(f, allowOverflow = false) {
    LastX = Stack[0];
    LastXI = StackI[0];
    Stack[0] = realResult(f(Stack[1], Stack[0]), allowOverflow);
    Stack[1] = Stack[2]; StackI[1] = StackI[2];
    Stack[2] = Stack[3]; StackI[2] = StackI[3];
}

function unopc(f) {
    LastX = Stack[0];
    LastXI = StackI[0];
    var r = f(new Complex(Stack[0], StackI[0]));
    if (r instanceof Complex) {
        if (![r.re, r.im].every(Number.isFinite)) throw new CalcError(0);
    Stack[0] = r.re;
        StackI[0] = r.im;
    } else {
        Stack[0] = r;
        StackI[0] = 0;
    }
}

function binopc(f) {
    LastX = Stack[0];
    LastXI = StackI[0];
    var r = f(new Complex(Stack[1], StackI[1]), new Complex(Stack[0], StackI[0]));
    if (![r.re, r.im].every(Number.isFinite)) throw new CalcError(0);
    Stack[0] = r.re;
    StackI[0] = r.im;
    Stack[1] = Stack[2]; StackI[1] = StackI[2];
    Stack[2] = Stack[3]; StackI[2] = StackI[3];
}

function unopm(f) {
    LastX = Stack[0];
    LastXI = StackI[0];
    var r = f(Stack[0]);
    checkSize(r.rows, r.cols);
    if (r.rows*r.cols > availableRegisters() + g_Matrix[Result].rows*g_Matrix[Result].cols) throw new CalcError(10);
    g_Matrix[Result] = r;
    Stack[0] = new Descriptor(Result);
}

function binopm(f) {
    LastX = Stack[0];
    LastXI = StackI[0];
    var r = f(Stack[1], Stack[0]);
    checkSize(r.rows, r.cols);
    if (r.rows*r.cols > availableRegisters() + g_Matrix[Result].rows*g_Matrix[Result].cols) throw new CalcError(10);
    g_Matrix[Result] = r;
    Stack[0] = new Descriptor(Result);
    Stack[1] = Stack[2]; StackI[1] = StackI[2];
    Stack[2] = Stack[3]; StackI[2] = StackI[3];
}

function op_sqrt() {
    if (Flags[8]) {
        unopc(function(x) {
            return x.sqrt();
        });
    } else {
        unop(Math.sqrt);
    }
}

function op_A() {
    op_gsb(11);
}

function op_x2() {
    if (Flags[8]) {
        unopc(function(x) {
            return x.square();
        });
    } else {
        unop(function(x) { return x * x; });
    }
}

function op_ex() {
    if (Flags[8]) {
        unopc(function(x) {
            return x.exp();
        });
    } else {
        unop(Math.exp, true);
    }
}

function op_B() {
    op_gsb(12);
}

function op_ln() {
    if (Flags[8]) {
        unopc(function(x) {
            return x.log();
        });
    } else {
        unop(Math.log);
    }
}

function op_10x() {
    if (Flags[8]) {
        unopc(function(x) {
            return x.exp10();
        });
    } else {
        unop(function(x) { return Math.pow(10, x); }, true);
    }
}

function op_C() {
    op_gsb(13);
}

function op_log() {
    if (Flags[8]) {
        unopc(function(x) {
            return x.log10();
        });
    } else {
        unop(function(x) { return Math.log(x) / Math.LN10; });
    }
}

function op_yx() {
    if (Flags[8]) {
        binopc(function(y, x) {
            return y.pow(x);
        });
    } else {
        if (Stack[1] === 0 && Stack[0] <= 0) throw new CalcError(0);
        binop(Math.pow, true);
    }
}

function op_D() {
    op_gsb(14);
}

function op_pct() {
    LastX = Stack[0];
    LastXI = StackI[0];
    Stack[0] = Stack[1] * Stack[0] / 100;
}

function op_1x() {
    if (Stack[0] instanceof Descriptor) {
        unopm(function(x) {
            return g_Matrix[x.label].inverse();
        });
    } else if (Flags[8]) {
        unopc(function(x) {
            return x.inv();
        });
    } else {
        unop(function(x) { return 1 / x; });
    }
}

function op_E() {
    op_gsb(15);
}

function op_dpct() {
    binop(function(y, x) {
        return (x - y) / y * 100;
    });
}

function op_chs() {
    if (DigitEntry) {
        var i = Entry.indexOf('e');
        if (i >= 0) {
            if (i+1 < Entry.length && Entry.charAt(i+1) === '-') {
                Entry = Entry.substr(0, i+1) + Entry.substr(i+2);
            } else {
                Entry = Entry.substr(0, i+1) + "-" + Entry.substr(i+1);
            }
        } else if (Entry.charAt(0) === '-') {
            Entry = Entry.substr(1);
        } else {
            Entry = '-' + Entry;
        }
        NewDigitEntry = true;
    } else if (Stack[0] instanceof Descriptor) {
        var x = Stack[0].label;
        g_Matrix[x] = g_Matrix[x].timesScalar(-1);
    } else {
        Stack[0] = -Stack[0];
    }
}

function op_matrix_clear() {
    g_Matrix = [new Mat(0, 0),
                new Mat(0, 0),
                new Mat(0, 0),
                new Mat(0, 0),
                new Mat(0, 0)];
}

function op_matrix_home() {
    Reg[0] = 1;
    Reg[1] = 1;
}

function op_matrix_complex2() {
    var m = Stack[0].label;
    g_Matrix[m] = g_Matrix[m].complex2();
}

function op_matrix_complex3() {
    var m = Stack[0].label;
    g_Matrix[m] = g_Matrix[m].complex3();
}

function op_matrix_transpose() {
    var m = Stack[0].label;
    g_Matrix[m] = g_Matrix[m].transpose();
}

function op_matrix_transmul() {
    binopm(function(y, x) {
        return g_Matrix[y.label].transpose().times(g_Matrix[x.label]);
    });
}

function op_matrix_residual() {
    binopm(function(y, x) {
        var Y = g_Matrix[y.label];
        var X = g_Matrix[x.label];
        var R = g_Matrix[Result];
        return R.residual(Y, X);
    });
}

function op_matrix_norm() {
    unop(function(x) {
        return g_Matrix[x.label].norm();
    });
}

function op_matrix_normf() {
    unop(function(x) {
        return g_Matrix[x.label].normF();
    });
}

function op_matrix_det() {
    unop(function(x) {
        return g_Matrix[x.label].det();
    });
}

function op_abs() {
    if (Stack[0] instanceof Descriptor) {
        throw new CalcError(1);
    }
    if (Flags[8]) {
        unopc(function(x) {
            return new Complex(x.abs(), 0);
        });
    } else {
        unop(Math.abs);
    }
}

function op_fix(n) {
    DisplayMode = 1;
    if (!(n >= 0 && n <= 9)) throw new CalcError(1);
    DisplayDigits = n;
    StackLift = OldStackLift;
}

function op_fix_index() {
    op_fix(trunc(Reg.I));
}

function op_deg() {
    FullCircle = 360;
    TrigFactor = Math.PI / 180;
    Display.set_trigmode(null);
    StackLift = OldStackLift;
}

function op_sci(n) {
    DisplayMode = 2;
    if (!(n >= 0 && n <= 9)) throw new CalcError(1);
    DisplayDigits = n;
    StackLift = OldStackLift;
}

function op_sci_index() {
    op_sci(trunc(Reg.I));
}

function op_rad() {
    FullCircle = Math.PI * 2; // for consistency, but we will not use this value
    TrigFactor = 1;
    Display.set_trigmode("RAD");
    StackLift = OldStackLift;
}

function op_eng(n) {
    DisplayMode = 3;
    if (!(n >= 0 && n <= 9)) throw new CalcError(1);
    DisplayDigits = n;
    StackLift = OldStackLift;
}

function op_eng_index() {
    op_eng(trunc(Reg.I));
}

function op_grd() {
    FullCircle = 400;
    TrigFactor = Math.PI / 200;
    Display.set_trigmode("GRAD");
    StackLift = OldStackLift;
}

function op_div() {
    if (Stack[0] instanceof Descriptor && Stack[1] instanceof Descriptor) {
        binopm(function(y, x) {
            return g_Matrix[x.label].inverse().times(g_Matrix[y.label]);
        });
    } else if (Stack[0] instanceof Descriptor) {
        binopm(function(y, x) {
            return g_Matrix[x.label].inverse().timesScalar(y);
        });
    } else if (Stack[1] instanceof Descriptor) {
        binopm(function(y, x) {
            return g_Matrix[y.label].timesScalar(1/x);
        });
    } else if (Flags[8]) {
        binopc(function(y, x) {
            return y.div(x);
        });
    } else {
        binop(function(y, x) { return y / x; });
    }
}

const numericalRoutines = new Set();
let workingRegisters = 0;
let pendingNumericalReturns = 0;

function runNumericalRoutine(operation, required, label) {
    if (numericalRoutines.has(operation)) throw new CalcError(7);
    const reservation = Math.max(0, required - workingRegisters);
    if (availableRegisters() < reservation) throw new CalcError(10);
    const extraReturn = Running ? 1 : 0;
    const returnDepth = ReturnStack.length;
    const start = PC;
    numericalRoutines.add(operation);
    workingRegisters += reservation;
    pendingNumericalReturns += extraReturn;
    try {
        operation(label);
    } catch (error) {
        Running = false;
        ReturnStack.length = returnDepth;
        PC = start;
        throw error;
    } finally {
        pendingNumericalReturns -= extraReturn;
        workingRegisters -= reservation;
        numericalRoutines.delete(operation);
    }
}

function op_solve(n) {
    runNumericalRoutine(solveEquation, 5, n);
}

function solverNumber(value) {
    return Number(value.toPrecision(10));
}

function solverDifference(left, right) {
    const magnitude = Math.max(Math.abs(left), Math.abs(right));
    if (!magnitude) return 0;
    const exponent = Number(magnitude.toExponential().split('e')[1]) - 9;
    const unit = Math.pow(10, exponent);
    if (Math.min(Math.abs(left), Math.abs(right)) < magnitude / 10) return solverNumber(left - right);
    return solverNumber((Math.round(left / unit * 10) - Math.round(right / unit * 10)) * unit / 10);
}

function reportEstimate(best, previous, failed) {
    Stack[3] = Stack[1];
    StackI[3] = StackI[1];
    StackI[0] = StackI[1] = StackI[2] = 0;
    Stack[2] = best.value;
    Stack[1] = previous.point;
    Stack[0] = best.point;
    StackLift = true;
    if (!failed) return;
    if (!Running) throw new CalcError(8);
    PC++;
}

function parabolicVertex(previous, best, trial) {
    const left = solverDifference(previous.point, best.point);
    const right = solverDifference(trial.point, best.point);
    const firstSlope = solverDifference(previous.value, best.value) / left;
    const secondSlope = solverDifference(trial.value, best.value) / right;
    const curvature = secondSlope - firstSlope;
    if (!curvature) return best.point;
    return solverNumber(best.point + (left * secondSlope - right * firstSlope) / (2 * curvature));
}

function solveEquation(n) {
    const sample = function(point) {
        checkBudget();
        fill(point);
        const depth = ReturnStack.length;
        op_gsb(n);
        while (ReturnStack.length > depth) {
            checkBudget();
            step();
        }
        return {point, value: solverNumber(Stack[0])};
    };
    const first = Stack[1];
    const second = Stack[0] !== first ? Stack[0] : first === 0 ? 1e-7 :
        first + Math.sign(first) * Math.pow(10, log10int(first) - 6);
    let best = sample(solverNumber(first));
    if (best.value === 0) return reportEstimate(best, best, false);
    let previous = sample(solverNumber(second));
    let fits = 0;
    for (let iteration = 0; iteration < 300; iteration++) {
        if (Math.abs(previous.value) < Math.abs(best.value)) {
            [previous, best] = [best, previous];
        }
        if (best.value === 0) return reportEstimate(best, best, false);
        const bracketed = Math.sign(best.value) !== Math.sign(previous.value);
        const span = best.point - previous.point;
        const difference = solverDifference(previous.value, best.value);
        const limit = 100 * Math.abs(span);
        const stepSize = difference ? span * best.value / difference : 100 * span;
        const distance = Math.sign(stepSize) * Math.min(limit, Math.abs(stepSize));
        let point = best.point + distance;
        if (!bracketed && Math.abs(distance) >= Math.abs(span)) {
            point += Math.sign(distance) * 1e-9 * (Math.abs(point) + Math.abs(distance));
        }
        point = solverNumber(point);
        if (bracketed && (point === best.point || point === previous.point)) {
            point = solverNumber(previous.point + span / 2);
            if (point === best.point || point === previous.point) {
                return reportEstimate(best, previous, false);
            }
        }
        if (!Number.isFinite(point) || Math.abs(point) > MAX || point === best.point) break;
        const trial = sample(point);
        if (trial.value === 0) return reportEstimate(trial, trial, false);
        if (Math.sign(trial.value) !== Math.sign(best.value)) {
            previous = trial;
        } else if (bracketed) {
            best = trial;
        } else if (Math.abs(trial.value) < Math.abs(best.value)) {
            previous = best;
            best = trial;
            fits = 0;
        } else {
            if (fits >= 3) break;
            const vertex = parabolicVertex(previous, best, trial);
            if (!Number.isFinite(vertex) || vertex === best.point || Math.abs(vertex) > MAX) break;
            previous = sample(vertex);
            fits++;
        }
    }
    return reportEstimate(best, previous, true);
}

function op_le() {
    if (Stack[0] <= Stack[1]) {
        // execute next opcode
    } else {
        PC++;
    }
}

let steppingDigits = false;

function op_sst() {
    if (Prgm) {
        PC++;
        if (PC >= Program.length) {
            PC = 0;
        }
    } else {
        if (DigitEntry && !steppingDigits) {
            DigitEntry = false;
            StackLift = true;
        }
        step();
        steppingDigits = DigitEntry;
        Running = false;
        if (PC >= Program.length) PC = 0;
    }
}

function op_bst() {
    if (PC > 0) {
        PC--;
    }
    StackLift = OldStackLift;
}

function op_gto_immediate(n) {
    if (n >= Program.length) throw new CalcError(4);
    PC = n;
}

function op_gto_label(n) {
    var p = PC + 1;
    while (true) {
        checkBudget();
        if (p >= Program.length) {
            p = 0;
        } else {
            //print(p + ": " + Program[p].info.keys);
            if (Program[p].info.keys.toString() === [42,21,n].toString()) {
                break;
            }
        }
        if (p === PC) {
            throw new CalcError(4);
        }
        p++;
    }
    PC = p;
}

function op_gto_index() {
    var i = trunc(Reg.I);
    if (i < 0) {
        op_gto_immediate(-i);
    } else if (i < 10) {
        op_gto_label(i);
    } else if (i < 20) {
        op_gto_label(numericLabel(i - 10, 10));
    } else if (i <= 24) {
        op_gto_label(i - 9);
    } else {
        alert("error 4 ");
    }
}

function op_sinh() {
    if (Flags[8]) {
        unopc(function(x) {
            return x.sinh();
        });
    } else {
        unop(sinh, true);
    }
}

function op_cosh() {
    if (Flags[8]) {
        unopc(function(x) {
            return x.cosh();
        });
    } else {
        unop(cosh, true);
    }
}

function op_tanh() {
    if (Flags[8]) {
        unopc(function(x) {
            return x.tanh();
        });
    } else {
        unop(tanh);
    }
}

function op_asinh() {
    if (Flags[8]) {
        unopc(function(x) {
            return x.asinh();
        });
    } else {
        unop(Math.asinh);
    }
}

function op_acosh() {
    if (Flags[8]) {
        unopc(function(x) {
            return x.acosh();
        });
    } else {
        unop(Math.acosh);
    }
}

function op_atanh() {
    if (Flags[8]) {
        unopc(function(x) {
            return x.atanh();
        });
    } else {
        unop(Math.atanh, true);
    }
}

function op_sin() {
    if (Flags[8]) {
        unopc(function(x) {
            return x.sin();
        });
    } else {
        unop(sin_drg_mode);
    }
}

function op_dim(m) {
    var oldmat = g_Matrix[m].m;
    var r = Stack[1];
    var c = Stack[0];
    checkSize(r, c);
    if (r*c > availableRegisters() + g_Matrix[m].rows*g_Matrix[m].cols) throw new CalcError(10);
    var i;
    if (oldmat.getRowDimension() > 0 && r > 0 && c > 0) {
        var a = oldmat.getArray();
        if (c < a[0].length) {
            for (i = 0; i < a.length; i++) {
                checkBudget();
                a[i] = a[i].slice(0, c);
            }
        } else if (c > a[0].length) {
            for (i = 0; i < a.length; i++) {
                checkBudget();
                for (j = a[i].length; j < c; j++) {
                    checkBudget();
                    a[i][j] = 0;
                }
            }
        }
        if (r < a.length) {
            a = a.slice(0, r);
        } else {
            while (r > a.length) {
                checkBudget();
                var b = new Array(a[0].length);
                for (i = 0; i < c; i++) {
                    checkBudget();
                    b[i] = 0;
                }
                a[a.length] = b;
            }
        }
        g_Matrix[m] = new Mat(new Matrix(a));
    } else {
        g_Matrix[m] = new Mat(Stack[1], Stack[0]);
    }
}

function op_dim_i() {
    var next = Math.max(1, trunc(Math.abs(Stack[0])));
    if (!isFinite(next) || next > highest + availableRegisters()) throw new CalcError(10);
    if (next < highest) Reg.fill(0, next+1);
    highest = next;
}

function op_asin() {
    if (Flags[8]) {
        unopc(function(x) {
            return x.asin();
        });
    } else {
        unop(function(x) {
            return Math.asin(x) / TrigFactor;
        });
    }
}

function op_cos() {
    if (Flags[8]) {
        unopc(function(x) {
            return x.cos();
        });
    } else {
        unop(cos_drg_mode);
    }
}

function op_index() {
    if (Flags[8]) {
        update_display_num(StackI[0]);
        DelayUpdate = 1000;
    }
    StackLift = OldStackLift;
}

function op_acos() {
    if (Flags[8]) {
        unopc(function(x) {
            return x.acos();
        });
    } else {
        unop(function(x) {
            return Math.acos(x) / TrigFactor;
        });
    }
}

function op_tan() {
    if (Flags[8]) {
        unopc(function(x) {
            return x.tan();
        });
    } else {
        unop(tan_drg_mode);
    }
}

function op_I() {
    op_sf(8);
    StackI[0] = Stack[0];
    Stack[0] = Stack[1];
    Stack[1] = Stack[2]; StackI[1] = StackI[2];
    Stack[2] = Stack[3]; StackI[2] = StackI[3];
}

function op_atan() {
    if (Flags[8]) {
        unopc(function(x) {
            return x.atan();
        });
    } else {
        unop(function(x) {
            return Math.atan(x) / TrigFactor;
        });
    }
}

function op_eex() {
    op_input('e');
}

function op_result(m) {
    Result = m;
}

function op_pi() {
    push(Math.PI);
}

function op_xchg(r) {
    checkRegister(r);
    var t = Reg[r];
    Reg[r] = Stack[0];
    Stack[0] = t;
}

function op_xchg_index() {
    op_xchg(Math.floor(Math.abs(Reg.I)));
}

function op_sf(f) {
    if (!(f >= 0 && f <= 9)) throw new CalcError(6);
    if (f === 8 && !Flags[8] && availableRegisters() < 5) throw new CalcError(10);
    Flags[f] = true;
}

function op_sf_index() {
    op_sf(Math.floor(Math.abs(Reg.I)));
}

function op_dse(r) {
    checkRegister(r);
    var n = trunc(Reg[r]);
    var f = Reg[r] - n;
    var s = sprintf("%.5f", f);
    var x = +s.substr(2, 3);
    var y = +s.substr(5, 2);
    if (y === 0) {
        y = 1;
    }
    n -= y;
    Reg[r] = n + f;
    if (n <= x) {
        PC++;
    }
}

function op_dse_index() {
    op_dse(Math.floor(Math.abs(Reg.I)));
}

function op_cf(f) {
    if (!(f >= 0 && f <= 9)) throw new CalcError(6);
    if (f === 8) StackI.fill(0);
    Flags[f] = false;
}

function op_cf_index() {
    op_cf(Math.floor(Math.abs(Reg.I)));
}

function op_isg(r) {
    checkRegister(r);
    var n = trunc(Reg[r]);
    var f = Reg[r] - n;
    var s = sprintf("%.5f", f);
    var x = +s.substr(2, 3);
    var y = +s.substr(5, 2);
    if (y === 0) {
        y = 1;
    }
    n += y;
    Reg[r] = n + f;
    if (n > x) {
        PC++;
    }
}

function op_isg_index() {
    op_isg(Math.floor(Math.abs(Reg.I)));
}

function op_ftest(f) {
    if (!(f >= 0 && f <= 9)) throw new CalcError(6);
    if (!Flags[f]) {
        PC++;
    }
}

function op_ftest_index() {
    op_ftest(Math.floor(Math.abs(Reg.I)));
}

function op_mul() {
    if (Stack[0] instanceof Descriptor && Stack[1] instanceof Descriptor) {
        binopm(function(y, x) {
            return g_Matrix[y.label].times(g_Matrix[x.label]);
        });
    } else if (Stack[0] instanceof Descriptor) {
        binopm(function(y, x) {
            return g_Matrix[x.label].timesScalar(Stack[1]);
        });
    } else if (Stack[1] instanceof Descriptor) {
        binopm(function(y, x) {
            return g_Matrix[y.label].timesScalar(Stack[0]);
        });
    } else if (Flags[8]) {
        binopc(function(y, x) {
            return y.mul(x);
        });
    } else {
        binop(function(y, x) { return y * x; });
    }
}

function integrateRomberg(lower, upper, evaluate, uncertaintyAt) {
    const width = upper - lower;
    const samplePrecision = 12;
    const initial = {constantSample: undefined, total: 0, error: 0, average: 0, firstEstimate: 0, secondEstimate: 0, thirdEstimate: 0};
    const refine = function(previous, divisions) {
        const stride = divisions % 2 === 0 ? 2 : 1;
        const samples = Array.from({length: Math.ceil((divisions - 1) / stride)}, (_, index) => stride * index + 1);
        const sums = samples.reduce((accumulator, index) => {
            const coordinate = 2 * index / divisions - 1;
            const square = coordinate * coordinate;
            const position = (2 + coordinate * (3 - square)) / 4;
            const point = Number((lower + width * position).toPrecision(samplePrecision));
            if (point <= Math.min(lower, upper) || point >= Math.max(lower, upper)) return {total: NaN, error: NaN};
            const value = Number(evaluate(point).toPrecision(samplePrecision));
            return {
                constantSample: accumulator.constantSample === undefined || accumulator.constantSample === value
                    ? value : null,
                total: accumulator.total + (1 - square) * value,
                error: accumulator.error + (1 - square) * uncertaintyAt(value)
            };
        }, {constantSample: previous.constantSample, total: previous.total, error: previous.error});
        const scale = 1.5 * width * divisions / (divisions * divisions - 1);
        const average = sums.total * scale;
        const uncertainty = sums.error * Math.abs(scale);
        const firstEstimate = (4 * average - previous.average) / 3;
        const secondEstimate = (16 * firstEstimate - previous.firstEstimate) / 15;
        const thirdEstimate = (64 * secondEstimate - previous.secondEstimate) / 63;
        return {...sums, average, uncertainty, firstEstimate, secondEstimate, thirdEstimate};
    };
    const converge = function(previous, divisions) {
        const current = refine(previous, divisions);
        const tolerance = current.uncertainty;
        const correction = Math.abs(current.secondEstimate - current.firstEstimate);
        const stable = divisions >= 32 && Math.abs(current.thirdEstimate - previous.thirdEstimate) <= tolerance;
        const safetyFactor = divisions === 8 ? 2 : 5;
        const estimate = correction * safetyFactor <= tolerance ? current.secondEstimate
            : divisions >= 16 && (stable || correction * 2 <= tolerance) ? current.thirdEstimate : null;
        if (estimate === null) {
            return divisions >= 128 ? null : converge(current, divisions * 2);
        }
        if (Number.isFinite(current.constantSample)) return {estimate, uncertainty: tolerance};
        const check = [3, 6, 12, 24, 48, 96, 192].filter(size => size <= Math.max(24, 1.5 * divisions))
            .reduce(refine, initial);
        if (Math.abs(check.secondEstimate - estimate) > tolerance || !Number.isFinite(check.secondEstimate)) return null;
        return {estimate, uncertainty: tolerance};
    };
    return converge([2, 4].reduce(refine, initial), 8);
}

function op_integrate(n) {
    runNumericalRoutine(integrateFunction, 23, n);
}

function integrateFunction(n) {
    var call = function(n) {
        var r = ReturnStack.length;
        op_gsb(n);
        while (ReturnStack.length > r) {
            checkBudget();
            step();
        }
    };
    const x0 = Stack[1];
    const x1 = Stack[0];
    const width = x1 - x0;
    const absolute = DisplayMode === 1;
    const resolution = 0.5 * Math.pow(10, -DisplayDigits);
    const zero = {estimate: 0, uncertainty: 0};
    const evaluate = function(point) {
        checkBudget();
        fill(point);
        call(n);
        return Stack[0];
    };
    const uncertaintyAt = function(value) {
        if (absolute) return resolution;
        return value === 0 ? 0 : resolution * Math.pow(10, log10int(value));
    };
    const sample = function(argument) {
        checkBudget();
        const distance = 1 / (1 + Math.exp(Math.PI * sinh(Math.abs(argument))));
        const point = argument < 0 ? x0 + width * distance : x1 - width * distance;
        if (point === x0 || point === x1) return zero;
        const value = evaluate(point);
        const weight = Math.PI * cosh(argument) * distance * (1 - distance);
        return {estimate: value * weight, uncertainty: uncertaintyAt(value) * weight};
    };
    const refine = function(divisions, previous) {
        const radius = Math.floor(3.125 * divisions);
        const indices = Array.from({length: radius}, (_, index) => index + 1)
            .filter(index => divisions === 2 || index % 2 === 1);
        const sum = indices.reduce((total, index) => {
            const argument = index / divisions;
            const left = sample(-argument);
            const right = sample(argument);
            return {
                estimate: total.estimate + left.estimate + right.estimate,
                uncertainty: total.uncertainty + left.uncertainty + right.uncertainty
            };
        }, divisions === 2 ? sample(0) : zero);
        const estimate = previous.estimate / 2 + width * sum.estimate / divisions;
        const uncertainty = absolute ? resolution * Math.abs(width)
            : previous.uncertainty / 2 + Math.abs(width) * sum.uncertainty / divisions;
        const difference = Math.abs(estimate - previous.estimate);
        if (divisions >= 16 && difference < 1e-9 * Math.max(1, Math.abs(estimate))) {
            return {estimate, uncertainty};
        }
        if (divisions >= 512) throw new CalcError(9);
        return refine(divisions * 2, {estimate, uncertainty});
    };
    const approximation = width === 0 ? zero : integrateRomberg(x0, x1, evaluate, uncertaintyAt);
    const result = approximation || refine(2, zero);
    Stack[3] = x0;
    Stack[2] = x1;
    const magnitude = Math.abs(Number(result.estimate.toPrecision(10)));
    const rounding = magnitude === 0 ? 0 : 0.5 * Math.pow(10, log10int(magnitude) - 9);
    Stack[1] = Number((result.uncertainty + rounding).toPrecision(10));
    Stack[0] = result.estimate;
}

function op_eq() {
    if (Stack[0] === 0) {
        // execute next opcode
    } else {
        PC++;
    }
}

function op_rs() {
    Running = !Running;
    NewStackLift = DigitEntry || OldStackLift;
}

function op_pse() {
    pause = 1000;
    update_display();
}

function op_pr() {
    Prgm = !Prgm;
    StackLift = OldStackLift;
}

function op_gsb(n) {
    if (Running) {
        if (ReturnStack.length + pendingNumericalReturns >= 7) throw new CalcError(5);
        ReturnStack.push(PC);
    } else {
        ReturnStack.push(0);
    }
    op_gto_label(n);
    Running = true;
}

function op_gsb_index() {
    if (Running) {
        if (ReturnStack.length + pendingNumericalReturns >= 7) throw new CalcError(5);
        ReturnStack.push(PC);
    } else {
        ReturnStack.push(0);
    }
    op_gto_index();
    Running = true;
}

function op_clear_stat() {
    var i;
    for (i in Stack) {
        checkBudget();
        Stack[i] = 0;
    }
    for (i = 2; i <= 7; i++) {
        checkBudget();
        Reg[i] = 0;
    }
    StackLift = OldStackLift;
}

function op_rtn() {
    if (ReturnStack.length > 0) {
        PC = ReturnStack.pop();
    } else {
        PC = 0;
    }
    if (PC === 0) {
        Running = false;
    }
}

function op_roll() {
    var t = Stack[0];
    var ti = StackI[0];
    Stack[0] = Stack[1]; StackI[0] = StackI[1];
    Stack[1] = Stack[2]; StackI[1] = StackI[2];
    Stack[2] = Stack[3]; StackI[2] = StackI[3];
    Stack[3] = t;
    StackI[3] = ti;
}

function op_clear_prgm() {
    if (Prgm) {
        Program = [null];
        programBytes = 0;
    }
    PC = 0;
}

function op_rollup() {
    var t = Stack[3];
    var ti = StackI[3];
    Stack[3] = Stack[2]; StackI[3] = StackI[2];
    Stack[2] = Stack[1]; StackI[2] = StackI[1];
    Stack[1] = Stack[0]; StackI[1] = StackI[0];
    Stack[0] = t;
    StackI[0] = ti;
}

function op_xy() {
    var t = Stack[0];
    var ti = StackI[0];
    Stack[0] = Stack[1]; StackI[0] = StackI[1];
    Stack[1] = t;
    StackI[1] = ti;
}

function op_clear_reg() {
    for (var i in Reg) {
        checkBudget();
        Reg[i] = 0;
    }
    StackLift = OldStackLift;
}

function op_rnd() {
    unop(function(x) {
        var factor = Math.pow(10, DisplayMode === 1 ? DisplayDigits : DisplayDigits - log10int(x));
        return Math.sign(x) * Math.round(Math.abs(x) * factor) / factor;
    });
}

function op_back() {
    if (Prgm) {
        if (PC > 0) {
            programBytes -= instructionBytes(Program[PC]);
            Program.splice(PC, 1);
            PC--;
        }
        return;
    } else if (Flags[9]) {
        Flags[9] = false;
        if (Stack[0] > MAX) {
            Stack[0] = MAX;
        } else if (Stack[0] < -MAX) {
            Stack[0] = -MAX;
        }
        return;
    } else if (DigitEntry && Entry.length > 0) {
        Entry = Entry.slice(0, -1).replace(/e-?$/, "").replace(/^-$/, "");
    } else {
        op_clx();
        Entry = "";
    }
    NewDigitEntry = true;
}

function op_clear_prefix() {
    Prefix = null;
    var x = Math.abs(Stack[0]);
    var s = sprintf("%.9e", x).replace(".", "").substr(0, 10);
    while (s.length < 10) {
        checkBudget();
        s += '0';
    }
    update_lcd(s);
    DelayUpdate = 1000;
    StackLift = OldStackLift;
}

function op_clx() {
    Stack[0] = 0;
    NewStackLift = false;
}

function op_enter() {
    push(Stack[0], true);
    // push() only pushes the real part,
    // so copy the imaginary part too
    StackI[0] = StackI[1];
    NewStackLift = false;
}

function op_rand() {
    push(Math.random());
}

function op_lastx() {
    push(LastX);
    StackI[0] = LastXI;
}

function op_to_r() {
    LastX = Stack[0];
    LastXI = StackI[0];
    var t, r;
    if (Flags[8]) {
        t = StackI[0];
        r = Stack[0];
        StackI[0] = r * sin_drg_mode(t);
        Stack[0] = r * cos_drg_mode(t);
    } else {
        t = Stack[1];
        r = Stack[0];
        Stack[1] = r * sin_drg_mode(t);
        Stack[0] = r * cos_drg_mode(t);
    }
}

function op_to_p() {
    LastX = Stack[0];
    LastXI = StackI[0];
    var x, y;
    if (Flags[8]) {
        y = StackI[0];
        x = Stack[0];
        StackI[0] = Math.atan2(y, x) / TrigFactor;
        Stack[0] = Math.sqrt(x*x + y*y);
    } else {
        y = Stack[1];
        x = Stack[0];
        Stack[1] = Math.atan2(y, x) / TrigFactor;
        Stack[0] = Math.sqrt(x*x + y*y);
    }
}

function op_to_hms() {
    unop(function(x) {
        var r = Math.floor(x);
        x -= r;
        x *= 60;
        r += Math.floor(x) / 100;
        x -= Math.floor(x);
        x *= 60;
        r += x / 10000;
        return r;
    });
}

function op_to_h() {
    unop(function(x) {
        var r = Math.floor(x);
        x -= Math.floor(x);
        x *= 100;
        r += Math.floor(x) / 60;
        x -= Math.floor(x);
        x *= 100;
        r += x / 3600;
        return r;
    });
}

function op_to_rad() {
    unop(function(x) { return x * Math.PI / 180; });
}

function op_to_deg() {
    unop(function(x) { return x * 180 / Math.PI; });
}

function op_sub() {
    if (Stack[0] instanceof Descriptor && Stack[1] instanceof Descriptor) {
        binopm(function(y, x) {
            return g_Matrix[y.label].minus(g_Matrix[x.label]);
        });
    } else if (Stack[0] instanceof Descriptor) {
        binopm(function(y, x) {
            var m = g_Matrix[x.label];
            return new Mat(m.rows, m.cols, Stack[1]).minus(m);
        });
    } else if (Stack[1] instanceof Descriptor) {
        binopm(function(y, x) {
            var m = g_Matrix[y.label];
            return m.minus(new Mat(m.rows, m.cols, Stack[0]));
        });
    } else if (Flags[8]) {
        binopc(function(y, x) {
            return y.sub(x);
        });
    } else {
        binop(numericalRoutines.has(solveEquation) ? solverDifference : function(y, x) { return y - x; });
    }
}

function op_re_im() {
    op_sf(8);
    var t = StackI[0];
    StackI[0] = Stack[0];
    Stack[0] = t;
}

function op_test(t) {
    var b;
    switch (t) {
        case 0: b = Stack[0] !== 0; break;
        case 1: b = Stack[0]  > 0; break;
        case 2: b = Stack[0]  < 0; break;
        case 3: b = Stack[0] >= 0; break;
        case 4: b = Stack[0] <= 0; break;
        case 5: b = Stack[0] == Stack[1]; break;
        case 6: b = Stack[0] != Stack[1]; break;
        case 7: b = Stack[0]  > Stack[1]; break;
        case 8: b = Stack[0]  < Stack[1]; break;
        case 9: b = Stack[0] >= Stack[1]; break;
    }
    if (!b) {
        PC++;
    }
}

function op_on() {
    On = !On;
}

function op_sto_reg(n) {
    checkRegister(n);
    Reg[n] = Stack[0];
}

function op_sto_op_reg(op, n) {
    if (op === "/" && Stack[0] === 0) throw new CalcError(0);
    checkRegister(n);
    switch (op) {
        case '+': Reg[n] += Stack[0]; break;
        case '-': Reg[n] -= Stack[0]; break;
        case '*': Reg[n] *= Stack[0]; break;
        case '/': Reg[n] /= Stack[0]; break;
    }
}

function op_sto_index(user) {
    if (Reg.I instanceof Descriptor) {
        op_sto_matrix(Reg.I.label, user);
    } else {
        op_sto_reg(Math.floor(Math.abs(Reg.I)));
    }
}

function op_sto_op_index(op) {
    op_sto_op_reg(op, Math.floor(Math.abs(Reg.I)));
}

function op_sto_matrix(m, user) {
    g_Matrix[m].set(Reg[0], Reg[1], Stack[0]);
    update_lcd(sprintf("%c %2d,%d", "A".charCodeAt(0) + m, Reg[0], Reg[1]));
    DelayUpdate = 1000;
    if (user) {
        if (Reg[1] < g_Matrix[m].cols) {
            Reg[1]++;
        } else if (Reg[0] < g_Matrix[m].rows) {
            Reg[0]++;
            Reg[1] = 1;
        } else {
            Reg[0] = 1;
            Reg[1] = 1;
            if (Running) {
                PC++;
            }
        }
    }
}

function op_sto_matrix_imm(m) {
    var x = Stack[0];
    var y = Stack[1];
    Stack[0] = Stack[2]; StackI[0] = StackI[2];
    Stack[1] = Stack[3]; StackI[1] = StackI[3];
    Stack[2] = Stack[3]; StackI[2] = StackI[3];
    g_Matrix[m].set(y, x, Stack[0]);
}

function op_sto_matrix_all(m) {
    if (Stack[0] instanceof Descriptor) {
        g_Matrix[m] = g_Matrix[Stack[0].label].copy();
    } else {
        for (var j = 1; j <= g_Matrix[m].rows; j++) {
            checkBudget();
            for (var i = 1; i <= g_Matrix[m].cols; i++) {
                checkBudget();
                g_Matrix[m].set(j, i, Stack[0]);
            }
        }
    }
}

function op_sto_result() {
    if (Stack[0] instanceof Descriptor) {
        Result = Stack[0].label;
    } else {
        throw new CalcError(1);
    }
}

function op_frac() {
    unop(function(x) {
        return x - trunc(x);
    });
}

function op_int() {
    unop(trunc);
}

function op_rcl_reg(r) {
    checkRegister(r);
    if (StackLift) {
        push(Reg[r]);
    } else {
        Stack[0] = Reg[r];
        StackI[0] = 0;
        StackLift = true;
    }
}

function op_rcl_op_reg(op, r) {
    if (op === "/" && Reg[r] === 0) throw new CalcError(0);
    checkRegister(r);
    switch (op) {
        case '+': Stack[0] += Reg[r]; break;
        case '-': Stack[0] -= Reg[r]; break;
        case '*': Stack[0] *= Reg[r]; break;
        case '/': Stack[0] /= Reg[r]; break;
    }
}

function op_rcl_index(user) {
    if (Reg.I instanceof Descriptor) {
        op_rcl_matrix(Reg.I.label, user);
    } else {
        op_rcl_reg(Math.floor(Math.abs(Reg.I)));
    }
}

function op_rcl_op_index(op) {
    op_rcl_op_reg(op, Math.floor(Math.abs(Reg.I)));
}

function op_rcl_descriptor(m) {
    push(new Descriptor(m));
}

function op_rcl_dim(m) {
    push(g_Matrix[m].rows);
    push(g_Matrix[m].cols);
}

function op_rcl_matrix(m, user) {
    if (StackLift) {
        push(g_Matrix[m].get(Reg[0], Reg[1]));
    } else {
        Stack[0] = g_Matrix[m].get(Reg[0], Reg[1]);
        StackLift = true;
    }
    update_lcd(sprintf("%c %2d,%d", "A".charCodeAt(0) + m, Reg[0], Reg[1]));
    DelayUpdate = 1000;
    if (user) {
        if (Reg[1] < g_Matrix[m].cols) {
            Reg[1]++;
        } else if (Reg[0] < g_Matrix[m].rows) {
            Reg[0]++;
            Reg[1] = 1;
        } else {
            Reg[0] = 1;
            Reg[1] = 1;
            if (Running) {
                PC++;
            }
        }
    }
}

function op_rcl_matrix_imm(m) {
    binop(function(y, x) {
        return g_Matrix[m].get(y, x);
    });
}

function op_rcl_result() {
    push(new Descriptor(Result));
}

function op_user() {
    User = !User;
    Display.set_user(User);
    StackLift = OldStackLift;
}

function op_mem() {
    update_lcd(highest + " " + Math.max(0, availableRegisters()) + " " + programRegisters() + "-" + (7 * programRegisters() - programBytes));
    DelayUpdate = 1600;
    StackLift = OldStackLift;
}

function op_fact() {
    unop(function(x) {
        if (x >= 0 && x === Math.floor(x)) {
            if (x > 69) {
                Flags[9] = true;
                return MAX;
            }
            var r = 1;
            while (x > 1) {
                checkBudget();
                r *= x;
                x -= 1;
            }
            return r;
        } else {
            x += 1;
            var gamma = function(z) {
                // Spouge approximation
                // https://en.wikipedia.org/wiki/Spouge's_approximation
                var kc = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
                var kf = 1.0;
                kc[0] = Math.sqrt(2.0 * Math.PI);
                for (var k = 1; k < 12; k++) {
                    checkBudget();
                    kc[k] = Math.exp(12.0 - k) * Math.pow(12.0 - k, k - 0.5) / kf;
                    kf *= -k;
                }
                var acc = kc[0];
                for (k = 1; k < 12; k++) {
                    checkBudget();
                    acc += kc[k] / (z + k);
                }
                acc *= Math.exp(-(z + 12)) * Math.pow(z + 12, z + 0.5);
                return acc / z;
            };
            if (x <= 0 && x === Math.floor(x)) {
                Flags[9] = true;
                return -MAX;
            }
            if (x < -70.06400563) {
                return 0;
            }
            if (x > 70.95757445) {
                Flags[9] = true;
                return MAX;
            }
            if (x >= -10) {
                return gamma(x);
            } else {
                return Math.PI / (gamma(1-x) * Math.sin(Math.PI * x));
            }
        }
    });
}

function op_mean() {
    checkRegister(7);
    if (Reg[2] === 0) throw new CalcError(2);
    push(Reg[5] / Reg[2]);
    push(Reg[3] / Reg[2]);
}

function op_yhat() {
    checkRegister(7);
    LastX = Stack[0];
    LastXI = StackI[0];
    var M = Reg[2] * Reg[4] - Reg[3] * Reg[3];
    var N = Reg[2] * Reg[6] - Reg[5] * Reg[5];
    var P = Reg[2] * Reg[7] - Reg[3] * Reg[5];
    if (Reg[2] < 2 || M*N <= 0) throw new CalcError(2);
    push(P / Math.sqrt(M * N));
    push((M * Reg[5] + P * (Reg[2] * LastX - Reg[3])) / (Reg[2] * M));
}

function op_s() {
    checkRegister(7);
    var M = Reg[2] * Reg[4] - Reg[3] * Reg[3];
    var N = Reg[2] * Reg[6] - Reg[5] * Reg[5];
    if (Reg[2] < 2 || M < 0 || N < 0) throw new CalcError(2);
    push(Math.sqrt(N / (Reg[2] * (Reg[2] - 1))));
    push(Math.sqrt(M / (Reg[2] * (Reg[2] - 1))));
}

function op_sum() {
    checkRegister(7);
    LastX = Stack[0];
    LastXI = StackI[0];
    Reg[2] += 1;
    Reg[3] += Stack[0];
    Reg[4] += Stack[0] * Stack[0];
    Reg[5] += Stack[1];
    Reg[6] += Stack[1] * Stack[1];
    Reg[7] += Stack[0] * Stack[1];
    Stack[0] = Reg[2];
    NewStackLift = false;
}

function op_lr() {
    checkRegister(7);
    var M = Reg[2] * Reg[4] - Reg[3] * Reg[3];
    var N = Reg[2] * Reg[6] - Reg[5] * Reg[5];
    var P = Reg[2] * Reg[7] - Reg[3] * Reg[5];
    if (Reg[2] < 2 || M === 0) throw new CalcError(2);
    push(P / M);
    push((M * Reg[5] - P * Reg[3]) / (Reg[2] * M));
}

function op_sumsub() {
    checkRegister(7);
    LastX = Stack[0];
    LastXI = StackI[0];
    Reg[2] -= 1;
    Reg[3] -= Stack[0];
    Reg[4] -= Stack[0] * Stack[0];
    Reg[5] -= Stack[1];
    Reg[6] -= Stack[1] * Stack[1];
    Reg[7] -= Stack[0] * Stack[1];
    Stack[0] = Reg[2];
    NewStackLift = false;
}

function op_add() {
    if (Stack[0] instanceof Descriptor && Stack[1] instanceof Descriptor) {
        binopm(function(y, x) {
            return g_Matrix[y.label].plus(g_Matrix[x.label]);
        });
    } else if (Stack[0] instanceof Descriptor) {
        binopm(function(y, x) {
            var m = g_Matrix[x.label];
            return m.plus(new Mat(m.rows, m.cols, Stack[1]));
        });
    } else if (Stack[1] instanceof Descriptor) {
        binopm(function(y, x) {
            var m = g_Matrix[y.label];
            return m.plus(new Mat(m.rows, m.cols, Stack[0]));
        });
    } else if (Flags[8]) {
        binopc(function(y, x) {
            return y.add(x);
        });
    } else {
        binop(function(y, x) { return y + x; });
    }
}

function op_Pyx() {
    if (Stack[0] instanceof Descriptor) {
        var m = Stack[0].label;
        g_Matrix[m] = g_Matrix[m].partition();
    } else {
        binop(function(y, x) {
            var r = 1;
            if (!Number.isInteger(y) || !Number.isInteger(x) || x < 0 || x > y) throw new CalcError(0);
            var t = y - x;
            while (y > t) {
                checkBudget();
                r *= y;
                y--;
            }
            return r;
        });
    }
}

function op_Cyx() {
    if (Stack[0] instanceof Descriptor) {
        var m = Stack[0].label;
        g_Matrix[m] = g_Matrix[m].unpartition();
    } else {
        binop(function(y, x) {
            var r = 1;
            if (!Number.isInteger(y) || !Number.isInteger(x) || x < 0 || x > y) throw new CalcError(0);
            var t = y - x;
            while (y > t) {
                checkBudget();
                r *= y;
                y--;
            }
            while (x > 1) {
                checkBudget();
                r /= x;
                x--;
            }
            return r;
        });
    }
}

function op_input(c) {
    if (!DigitEntry) {
        if (StackLift) {
            push("");
        }
        Entry = "";
    }
    if (Entry.length === 0) {
        switch (c) {
            case 'e':
                Entry = "1";
                break;
            case '.':
                Entry = "0";
                break;
        }
    }
    NewDigitEntry = true;
    if (Entry.includes("e")) {
        if (c === "." || c === "e") return;
        const [mantissa, exponent] = Entry.split("e");
        const digits = (exponent.replace("-", "") + c).slice(-2);
        Entry = mantissa + "e" + (exponent.startsWith("-") ? "-" : "") + digits;
        return;
    }
    if (c === "." && Entry.includes(".")) return;
    if (c === "e" && (Math.abs(Number(Entry)) >= 1e7 || Math.abs(Number(Entry)) < 1e-6)) return;
    if (c !== "." && c !== "e" && Entry.replace(/\D/g, "").length >= 10) return;
    Entry += c;
}

function decode_matrix(k) {
    Prefix = function(k) {
        switch (k) {
            case '0': return new Opcode(new OpcodeInfo([42,16,0], op_matrix_clear));
            case '1': return new Opcode(new OpcodeInfo([42,16,1], op_matrix_home));
            case '2': return new Opcode(new OpcodeInfo([42,16,2], op_matrix_complex2));
            case '3': return new Opcode(new OpcodeInfo([42,16,3], op_matrix_complex3));
            case '4': return new Opcode(new OpcodeInfo([42,16,4], op_matrix_transpose));
            case '5': return new Opcode(new OpcodeInfo([42,16,5], op_matrix_transmul));
            case '6': return new Opcode(new OpcodeInfo([42,16,6], op_matrix_residual));
            case '7': return new Opcode(new OpcodeInfo([42,16,7], op_matrix_norm));
            case '8': return new Opcode(new OpcodeInfo([42,16,8], op_matrix_normf));
            case '9': return new Opcode(new OpcodeInfo([42,16,9], op_matrix_det));
        }
    };
    return null;
}

function decode_fix(k) {
    Prefix = function(k) {
        if (k >= '0' && k <= '9') {
            var i = Number(k);
            return new Opcode(new OpcodeInfo([42,7,i]), function() { op_fix(i); });
        } else if (k === 't') {
            return new Opcode(new OpcodeInfo([42,7,25]), op_fix_index);
        }
    };
    return null;
}

function decode_sci(k) {
    Prefix = function(k) {
        if (k >= '0' && k <= '9') {
            var i = Number(k);
            return new Opcode(new OpcodeInfo([42,8,i]), function() { op_sci(i); });
        } else if (k === 't') {
            return new Opcode(new OpcodeInfo([42,8,25]), op_sci_index);
        }
    };
    return null;
}

function decode_eng(k) {
    Prefix = function(k) {
        if (k >= '0' && k <= '9') {
            var i = Number(k);
            return new Opcode(new OpcodeInfo([42,9,i]), function() { op_eng(i); });
        } else if (k === 't') {
            return new Opcode(new OpcodeInfo([42,9,25]), op_eng_index);
        }
    };
    return null;
}

function decode_solve(k) {
    var f = 1;
    Prefix = function(k) {
        var i;
        if (k === '.') {
            f = 10;
            Prefix = OldPrefix;
            return null;
        } else if (k >= '0' && k <= '9') {
            i = numericLabel(k, f);
            return new Opcode(new OpcodeInfo([42,10,i]), function() { op_solve(i); });
        } else {
            i = "qE)^\\".indexOf(k);
            if (i >= 0) {
                return new Opcode(new OpcodeInfo([42,10,11+i]), function() { op_solve(11+i); });
            }
        }
    };
    return null;
}

function decode_lbl(k) {
    var f = 1;
    Prefix = function(k) {
        var i;
        if (k === '.') {
            f = 10;
            Prefix = OldPrefix;
            return null;
        } else if (k >= '0' && k <= '9') {
            i = numericLabel(k, f);
            return new Opcode(new OpcodeInfo([42,21,i]), function() {});
        } else {
            i = "qE)^\\".indexOf(k);
            if (i >= 0) {
                return new Opcode(new OpcodeInfo([42,21,11+i]), function() {});
            }
        }
    };
    return null;
}

function decode_gto() {
    var f = 1;
    var immediate = false;
    var n = 0;
    var i = 0;
    Prefix = function(k) {
        var x;
        if (k === '_' && n === 0) {
            immediate = true;
            Prefix = OldPrefix;
            return null;
        } else if (k === '.') {
            f = 10;
            Prefix = OldPrefix;
            return null;
        } else if (k >= '0' && k <= '9') {
            x = Number(k);
            if (immediate) {
                n = n * 10 + x;
                i++;
                if (i === 3) {
                    return new Opcode(new OpcodeInfo([22], null, false), function() { op_gto_immediate(n); });
                }
                Prefix = OldPrefix;
                return null;
            } else {
                x = numericLabel(x, f);
                return new Opcode(new OpcodeInfo([22,x]), function() { op_gto_label(x); });
            }
        } else if (k === 't') {
            return new Opcode(new OpcodeInfo([22,25]), function() { op_gto_index(); });
        } else {
            x = "qE)^\\".indexOf(k);
            if (x >= 0) {
                return new Opcode(new OpcodeInfo([22,11+x]), function() { op_gto_label(11+x); });
            }
        }
    };
    return null;
}

function decode_hyp(k) {
    Prefix = function(k) {
        switch (k) {
            case 's': return new Opcode(new OpcodeInfo([42,22,23], op_sinh));
            case 'c': return new Opcode(new OpcodeInfo([42,22,24], op_cosh));
            case 't': return new Opcode(new OpcodeInfo([42,22,25], op_tanh));
        }
    };
    return null;
}

function decode_ahyp(k) {
    Prefix = function(k) {
        switch (k) {
            case 's': return new Opcode(new OpcodeInfo([43,22,23], op_asinh));
            case 'c': return new Opcode(new OpcodeInfo([43,22,24], op_acosh));
            case 't': return new Opcode(new OpcodeInfo([43,22,25], op_atanh));
        }
    };
    return null;
}

function decode_dim(k) {
    Prefix = function(k) {
        if (k == 'c') {
            return new Opcode(new OpcodeInfo([42,23,24]), op_dim_i);
        } else {
            var i = "qE)^\\".indexOf(k);
            if (i >= 0) {
                return new Opcode(new OpcodeInfo([42,23,11+i]), function() { op_dim(i); });
            }
        }
    };
    return null;
}

function decode_result(k) {
    Prefix = function(k) {
        var i = "qE)^\\".indexOf(k);
        if (i >= 0) {
            return new Opcode(new OpcodeInfo([42,26,11+i]), function() { op_result(i); });
        }
    };
    return null;
}

function decode_xchg(k) {
    var f = 0;
    Prefix = function(k) {
        if (k === '.') {
            f = 10;
            Prefix = OldPrefix;
            return null;
        } else if (k >= '0' && k <= '9') {
            var i = Number(k) + f;
            return new Opcode(new OpcodeInfo([42,4,i]), function() { op_xchg(i); });
        } else if (k === 'c') {
            return new Opcode(new OpcodeInfo([42,4,24]), op_xchg_index);
        } else if (k === 't') {
            return new Opcode(new OpcodeInfo([42,4,25]), function() { op_xchg('I'); });
        }
    };
    return null;
}

function decode_sf(k) {
    Prefix = function(k) {
        if (k >= '0' && k <= '9') {
            var i = Number(k);
            return new Opcode(new OpcodeInfo([43,4,i]), function() { op_sf(i); });
        } else if (k === 't') {
            return new Opcode(new OpcodeInfo([43,4,25]), op_sf_index);
        }
    };
    return null;
}

function decode_dse(k) {
    var f = 0;
    Prefix = function(k) {
        if (k === '.') {
            f = 10;
            Prefix = OldPrefix;
            return null;
        } else if (k >= '0' && k <= '9') {
            var i = Number(k) + f;
            return new Opcode(new OpcodeInfo([42,5,i]), function() { op_dse(i); });
        } else if (k === 'c') {
            return new Opcode(new OpcodeInfo([42,5,24]), op_dse_index);
        } else if (k === 't') {
            return new Opcode(new OpcodeInfo([42,5,25]), function() { op_dse('I'); });
        }
    };
    return null;
}

function decode_cf(k) {
    Prefix = function(k) {
        if (k >= '0' && k <= '9') {
            var i = Number(k);
            return new Opcode(new OpcodeInfo([43,5,i]), function() { op_cf(i); });
        } else if (k === 't') {
            return new Opcode(new OpcodeInfo([43,5,25]), op_cf_index);
        }
    };
    return null;
}

function decode_isg(k) {
    var f = 0;
    Prefix = function(k) {
        if (k === '.') {
            f = 10;
            Prefix = OldPrefix;
            return null;
        } else if (k >= '0' && k <= '9') {
            var i = Number(k) + f;
            return new Opcode(new OpcodeInfo([42,6,i]), function() { op_isg(i); });
        } else if (k === 'c') {
            return new Opcode(new OpcodeInfo([42,6,24]), op_isg_index);
        } else if (k === 't') {
            return new Opcode(new OpcodeInfo([42,6,25]), function() { op_isg('I'); });
        }
    };
    return null;
}

function decode_ftest(k) {
    Prefix = function(k) {
        if (k >= '0' && k <= '9') {
            var i = Number(k);
            return new Opcode(new OpcodeInfo([43,6,i]), function() { op_ftest(i); });
        } else if (k === 't') {
            return new Opcode(new OpcodeInfo([43,6,25]), op_ftest_index);
        }
    };
    return null;
}

function decode_integrate(k) {
    var f = 1;
    Prefix = function(k) {
        var i;
        if (k === '.') {
            f = 10;
            Prefix = OldPrefix;
            return null;
        } else if (k >= '0' && k <= '9') {
            i = numericLabel(k, f);
            return new Opcode(new OpcodeInfo([42,20,i]), function() { op_integrate(i); });
        } else {
            i = "qE)^\\".indexOf(k);
            if (i >= 0) {
                return new Opcode(new OpcodeInfo([42,20,11+i]), function() { op_integrate(11+i); });
            }
        }
    };
    return null;
}

function decode_gsb() {
    var f = 1;
    Prefix = function(k) {
        var i;
        if (k === '.') {
            f = 10;
            Prefix = OldPrefix;
            return null;
        } else if (k >= '0' && k <= '9') {
            i = numericLabel(k, f);
            return new Opcode(new OpcodeInfo([32,i]), function() { op_gsb(i); });
        } else if (k === 't') {
            return new Opcode(new OpcodeInfo([32,25]), function() { op_gsb_index(); });
        } else {
            i = "qE)^\\".indexOf(k);
            if (i >= 0) {
                return new Opcode(new OpcodeInfo([32,11+i]), function() { op_gsb(11+i); });
            }
        }
    };
    return null;
}

function decode_test(k) {
    Prefix = function(k) {
        if (k >= '0' && k <= '9') {
            var i = Number(k);
            return new Opcode(new OpcodeInfo([43,30,i]), function() { op_test(i); });
        }
    };
    return null;
}

function decode_f() {
    Shift = 1;
    Display.clear_shift();
    Display.set_shift("f");
    return null;
}

function decode_g() {
    Shift = 2;
    Display.clear_shift();
    Display.set_shift("g");
    return null;
}

function decode_sto(k) {
    var f = 0;
    var op = null;
    var g = false;
    Prefix = function(k) {
        var i, u;
        if (k === '.') {
            f = 10;
            Prefix = OldPrefix;
            return null;
        } else if (k >= '0' && k <= '9') {
            i = Number(k) + f;
            if (op !== null) {
                return new Opcode(new OpcodeInfo([44,OpcodeIndex[op],i]), function() { op_sto_op_reg(op, i); });
            } else {
                return new Opcode(new OpcodeInfo([44,i]), function() { op_sto_reg(i); });
            }
        } else if (k === '+' || k === '-' || k === '*' || k === '/') {
            op = k;
            Prefix = OldPrefix;
            return null;
        } else if (k === '_') {
            Prefix = function(k) {
                i = "qE)^\\".indexOf(k);
                if (i >= 0) {
                    return new Opcode(new OpcodeInfo([44,16,11+i]), function() { op_sto_matrix_all(i); });
                }
            };
            return null;
        } else if (k === 'c') {
            if (op !== null) {
                return new Opcode(new OpcodeInfo([44,OpcodeIndex[op],24]), function() { op_sto_op_index(op); });
            } else {
                u = User;
                return new Opcode(new OpcodeInfo([44,24]), function() { op_sto_index(u); });
            }
        } else if (k === 't') {
            if (op !== null) {
                return new Opcode(new OpcodeInfo([44,OpcodeIndex[op],25]), function() { op_sto_op_reg(op, 'I'); });
            } else {
                return new Opcode(new OpcodeInfo([44,25]), function() { op_sto_reg('I'); });
            }
        } else if (k === 'e') {
            return new Opcode(new OpcodeInfo([44,26]), op_sto_result);
        } else if (k === 'g') {
            g = true;
            Prefix = OldPrefix;
            return null;
        } else {
            i = "qE)^\\".indexOf(k);
            if (i >= 0) {
                if (g) {
                    return new Opcode(new OpcodeInfo([44,43,11+i]), function() { op_sto_matrix_imm(i); });
                } else {
                    u = User; // capture current value
                    return new Opcode(new OpcodeInfo([44,11+i], null, true, User), function() { op_sto_matrix(i, u); });
                }
            }
        }
    };
    return null;
}

function decode_rcl(k) {
    var f = 0;
    var op = null;
    var g = false;
    Prefix = function(k) {
        var i, u;
        if (k === '.') {
            f = 10;
            Prefix = OldPrefix;
            return null;
        } else if (k >= '0' && k <= '9') {
            i = Number(k) + f;
            if (op !== null) {
                return new Opcode(new OpcodeInfo([45,OpcodeIndex[op],i]), function() { op_rcl_op_reg(op, i); });
            } else {
                return new Opcode(new OpcodeInfo([45,i]), function() { op_rcl_reg(i); });
            }
        } else if (k === '+' || k === '-' || k === '*' || k === '/') {
            op = k;
            Prefix = OldPrefix;
            return null;
        } else if (k === '_') {
            Prefix = function(k) {
                i = "qE)^\\".indexOf(k);
                if (i >= 0) {
                    return new Opcode(new OpcodeInfo([45,16,11+i]), function() { op_rcl_descriptor(i); });
                }
            };
            return null;
        } else if (k === 's') {
            Prefix = function(k) {
                if (k === "c") return new Opcode(new OpcodeInfo([45,23,24]), function() { push(highest); });
                i = "qE)^\\".indexOf(k);
                if (i >= 0) {
                    return new Opcode(new OpcodeInfo([45,23,11+i]), function() { op_rcl_dim(i); });
                }
            };
            return null;
        } else if (k === 'c') {
            if (op !== null) {
                return new Opcode(new OpcodeInfo([45,OpcodeIndex[op],24]), function() { op_rcl_op_index(op); });
            } else {
                u = User;
                return new Opcode(new OpcodeInfo([45,24]), function() { op_rcl_index(u); });
            }
        } else if (k === 't') {
            if (op !== null) {
                return new Opcode(new OpcodeInfo([45,OpcodeIndex[op],25]), function() { op_rcl_op_reg(op, 'I'); });
            } else {
                return new Opcode(new OpcodeInfo([45,25]), function() { op_rcl_reg('I'); });
            }
        } else if (k === 'e') {
            return new Opcode(new OpcodeInfo([45,26]), op_rcl_result);
        } else if (k === 'g') {
            g = true;
            Prefix = OldPrefix;
            return null;
        } else {
            i = "qE)^\\".indexOf(k);
            if (i >= 0) {
                if (g) {
                    return new Opcode(new OpcodeInfo([45,43,11+i]), function() { op_rcl_matrix_imm(i); });
                } else {
                    u = User; // capture current value
                    return new Opcode(new OpcodeInfo([45,11+i], null, true, User), function() { op_rcl_matrix(i, u); });
                }
            }
        }
    };
    return null;
}

function decode(k) {
    var d = null;
    var s = Shift;
    Shift = -1;
    if (Prefix != null) {
        d = Prefix;
    } else if (typeof(CharTable[k]) === "object") {
        if (User && "qE)^\\".indexOf(k) >= 0) {
            switch (s) {
                case 0: s = 1; break;
                case 1: s = 0; break;
            }
        }
        d = CharTable[k][s];
    } else {
        d = CharTable[k];
        if (d === undefined) {
            return null;
        }
    }
    OldPrefix = Prefix;
    Prefix = null;
    var r = d(k);
    if (Shift === -1) {
        Shift = 0;
        Display.clear_shift();
    }
    return r;
}

function step() {
    if (PC === 0) {
        PC = 1;
    }
    if (PC < Program.length) {
        //console.log("PC", PC, Program[PC].info.defn);
        var p = PC;
        PC++;
        try {
            Program[p].exec();
            if (!Running && PC >= Program.length) PC = 0;
        } catch (e) {
            if (numericalRoutines.size > 0) throw e;
            Running = false;
            if (e.name === "CalcError") {
                update_lcd("Error " + e.code);
                DelayUpdate = -1;
            } else {
                throw e;
            }
        }
    } else {
        op_rtn();
    }
}

function run() {
    RunTimer = null;
    if (!Running) {
        alert("run() called when not Running");
        return;
    }
    step();
    if (Running) {
        RunTimer = setTimeout(run, 0);
    } else {
        update_display();
    }
}

function delay_update_timeout() {
    if (!TemporaryDisplay) {
        update_display();
    }
    DisplayTimeout = 0;
}

function key_up() {
    if (TemporaryDisplay) {
        TemporaryDisplay = false;
        if (DisplayTimeout === 0) {
            delay_update_timeout();
        }
    }
}

function key_down(k, override) {
    if (!On && k != '\x1b') {
        return;
    }
    if (DisableKeys && !override) {
        return;
    }
    var op = decode(k);
    if (op === undefined) {
        //console.log("undefined decode: "+k);
        return;
    }
    if (Running) {
        clearTimeout(RunTimer);
        Running = false;
        return;
    }
    if (op !== null) {
        try {
            if (Prgm && op.info.programmable) {
                op.input = [pending, User];
                const required = instructionBytes(op);
                const capacity = 7 * (programRegisters() + availableRegisters());
                if (programBytes + required > capacity) throw new CalcError(4);
                programBytes += required;
                PC++;
                Program.splice(PC, 0, op);
            } else {
                op.exec();
                if (Running) {
                    RunTimer = setTimeout(run, 0);
                }
            }
        } catch (e) {
            if (e.name === "CalcError") {
                update_lcd("Error " + e.code);
                DelayUpdate = -1;
            } else {
                throw e;
            }
        }
    }
    if (DelayUpdate === 0) {
        update_display();
    } else {
        if (DelayUpdate > 0) {
            TemporaryDisplay = true;
            DisplayTimeout = setTimeout(delay_update_timeout, DelayUpdate);
        }
        DelayUpdate = 0;
    }
}

function key(k, override) {
    key_down(k, override);
    key_up();
}

function paste(s) {
    if (!Prgm) {
        new Opcode(null, function() { push(s); }).exec();
        update_display();
    }
}

function init() {
    for (var i = 0; i < Reg.length; i++) {
        checkBudget();
        Reg[i] = 0;
    }
    update_display();
}

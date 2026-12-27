var budget = 100000;
var highest = 19;
var pause = 0;
var pending = "";
var Display = {
    clear_shift() {}, set_shift() {}, set_user() {}, set_trigmode() {},
    set_complex() {}, set_prgm() {}
};

function checkBudget() {
    if (--budget < 0) throw new CalcError(9);
}

function checkSize(rows, columns) {
    if (![rows, columns].every(value => Number.isInteger(value) && value >= 0 && value <= 64)
        || rows * columns > 64) throw new CalcError(10);
}

function checkRegister(index) {
    if (index !== "I" && !(index >= 0 && index <= highest)) throw new CalcError(3);
}

function availableRegisters() {
    return 65 - highest - workingRegisters - programRegisters() - (Flags[8] ? 5 : 0)
        - g_Matrix.reduce((count, matrix) => count + matrix.rows * matrix.cols, 0);
}

function setTimeout(callback, delay) {
    pause = delay;
    return 1;
}

function clearTimeout() {}
function setInterval() { return 1; }
function clearInterval() {}
function alert() { throw new CalcError(4); }

update_lcd = function(value) { LcdDisplay = String(value); };
init();
Reg.I = 0;

function saveMemory() {
    return JSON.stringify([
        Stack, StackI, LastX, LastXI, Reg, Reg.I, Entry, DigitEntry, StackLift,
        DisplayMode, DisplayDigits, FullCircle, Flags, User, Prgm, PC, Result,
        g_Matrix.map(matrix => [matrix.rows, matrix.cols, matrix.m.getArray()]),
        Program.slice(1).map(instruction => instruction.input), ReturnStack, highest, steppingDigits
    ]);
}

function restoreMemory(memory) {
    const values = JSON.parse(memory, (_, value) =>
        value && Number.isInteger(value.label) ? new Descriptor(value.label) : value);
    let matrices, instructions, index;
    [Stack, StackI, LastX, LastXI, Reg, index, Entry, DigitEntry, StackLift,
        DisplayMode, DisplayDigits, FullCircle, Flags, User, Prgm, PC, Result,
        matrices, instructions, ReturnStack, highest, steppingDigits = false] = values;
    if (Stack.length !== 4 || Reg.length !== 66 || matrices.length !== 5 ||
        instructions.length > 448 || !(DisplayDigits >= 0 && DisplayDigits <= 9))
        throw new CalcError(4);
    Reg.I = index;
    TrigFactor = 2 * Math.PI / FullCircle;
    g_Matrix = matrices.map(([rows, columns, data]) => {
        checkSize(rows, columns);
        return rows * columns ? new Mat(new Matrix(data)) : new Mat(rows, columns);
    });
    const originalUser = User;
    Program = [null].concat(instructions.map(input => {
        User = input[1];
        const instruction = Array.from(input[0]).reduce((_, character) => decode(character), null);
        instruction.input = input;
        return instruction;
    }));
    User = originalUser;
    if (PC >= Program.length) PC = 0;
    programBytes = Program.slice(1).reduce((total, instruction) =>
        total + instructionBytes(instruction), 0);
    const legacyCapacity = availableRegisters() + programRegisters()
        - Math.ceil(instructions.length / 7) + (Flags[8] ? 5 : 0);
    if (!Number.isInteger(highest) || highest < 1 || highest > 65 || legacyCapacity < 0)
        throw new CalcError(10);
    update_display();
}

function advance(command) {
    if (command === null) {
        if (Running) step();
        if (DelayUpdate >= 0) update_display();
        DelayUpdate = 0;
        return;
    }
    if (Running || LcdDisplay.startsWith("Error")) {
        Running = false;
        update_display();
        return;
    }
    if (command !== "T") steppingDigits = false;
    pending = (pending + command).slice(-24);
    key(command);
    if (!Shift && !Prefix) pending = "";
}

return function(command, memory) {
    budget = 100000;
    if (command === "previewStep") {
        if (Running || Prgm || Prefix || Shift || LcdDisplay.startsWith("Error")) return "";
        return programLine(PC || (Program.length > 1 ? 1 : 0));
    }
    pause = 0;
    if (memory) restoreMemory(memory);
    try {
        if (memory && availableRegisters() < 0) update_lcd("Error 10");
        else advance(command);
    } catch (error) {
        Running = false;
        Shift = 0;
        Prefix = null;
        pending = "";
        update_lcd("Error " + (error.code ?? 0));
    }
    const indicators = [User && "USER", FullCircle === 400 && "GRAD",
        FullCircle < 7 && "RAD", Flags[8] && "C", Prgm && "PRGM", Running && "RUN",
        Flags[9] && "OVERFLOW"].filter(Boolean).join("  ");
    return JSON.stringify([Prgm ? LcdDisplay : LcdDisplay.replace(/,/g, ""),
        ["", "f", "g"][Shift], indicators, Running, pause, Running ? "" : saveMemory()]);
};

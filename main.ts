let voeden = 20
let knuffel = 20
let dood = 0
basic.forever(function () {
    if (input.buttonIsPressed(Button.A)) {
        voeden += 5
    }
})
basic.forever(function () {
    if (input.buttonIsPressed(Button.B)) {
        knuffel += 5
    }
})
basic.forever(function () {
    if (voeden >= 10 && knuffel >= 10) {
        basic.showIcon(IconNames.Happy)
    }
    if (knuffel < 10 || voeden < 10) {
        basic.showIcon(IconNames.Sad)
    }
    if (dood == 1) {
        basic.showIcon(IconNames.Asleep)
    }
})
basic.forever(function () {
    knuffel += -1
    voeden += -1
    dood += 0
})

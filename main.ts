let distancia = 0
basic.forever(function () {
    distancia = sonar.ping(
    DigitalPin.P1,
    DigitalPin.P2,
    PingUnit.Centimeters
    )
    if (distancia < 50 && distancia > 0) {
        // Si hay un objeto a menos de 50 cm
        // Activa vibración o pitido
        pins.digitalWritePin(DigitalPin.P0, 1)
        // Emite tono corto
        music.playTone(262, music.beat(BeatFraction.Quarter))
        basic.showIcon(IconNames.Skull)
    } else {
        // Si no hay obstáculo
        pins.digitalWritePin(DigitalPin.P0, 0)
        basic.clearScreen()
    }
    basic.pause(200)
})

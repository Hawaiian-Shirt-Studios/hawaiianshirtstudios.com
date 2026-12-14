// The same small, standalone script runs on the studio's static site.
// Silhouettes are traced in the 800 px source's coordinates, back to front.
// Each row gives the depth, silhouette and optional edge softness in source
// pixels. Keep anything touching the ground on the same sheet as its footing.
;(() => {
  // prettier-ignore
  const scenes = {
    'paper-valley': [
      [0.25, 'M-5 160 Q242 130 325 119 Q363 112 403 127 Q467 106 494 111 L516 107 538 108 552 102 585 91 630 111 645 109 683 120 Q696 119 709 123 L805 159 V405 H-5Z'],
      [0.52, 'M-5 185 Q230 182 307 142 Q355 114 401 130 Q428 119 456 126 L488 131 C511 127 533 116 544 116 Q562 121 576 130 L618 143 638 147 661 142 695 130 709 123 Q722 118 734 111 Q769 94 805 94 V405 H-5Z'],
      [1, 'M-5 280 L260 282 C290 279 304 274 316 263 C353 234 385 226 457 221 C514 220 570 253 595 281 Q612 300 614 323 Q619 286 653 253 Q709 195 805 190 V405 H-5Z'],
    ],
    beacon: [
      // Leave the lighthouse and its beam together. The sea and two
      // intervening headlands move across the foot of the promontory.
      [0.32, 'M-5 235 Q90 238 188 241 L283 253 364 258 427 275 460 252 531 242 544 224 590 209 617 206 668 213 703 205 744 193 805 154 V405 H-5Z'],
      [0.66, 'M-5 360 L406 349 470 344 503 334 513 318 529 310 538 310 570 295 588 278 594 258 606 244 647 230 691 216 731 201 805 178 V405 H-5Z'],
      [1, 'M-5 400 H458 L479 377 495 369 532 377 548 370 556 356 570 354 581 334 598 326 608 331 627 296 647 293 664 267 702 258 737 242 763 234 805 212 V405 H-5Z'],
    ],
    adventure: [
      [0.36, 'M-5 172 L217 163 259 184 287 205 310 200 372 223 393 230 424 245 468 273 503 291 517 310 805 330 V405 H-5Z', 7],
      [0.77, 'M289 405 L361 373 372 363 422 355 470 336 505 321 520 300 526 291 542 289 550 283 561 278 570 270 580 261 586 261 597 253 605 241 608 242 610 236 614 231 618 225 625.5 227.5 626.4 201 625.5 200.5 625.8 197.5 627.3 196.5 630.6 198 Q632 197 632.8 192 L634 190 632.5 185 636.8 182 Q640.4 181 641.5 188 Q648.4 187 648.1 195 L649.3 199 648.2 207 647 207 647.5 211 646.5 211 646.2 208 645.9 213.5 645.2 213.5 645.1 208 644.4 208 644 217 645.6 222 645.4 230.8 651 231 655 232 659 233 669 240 678 238 702 254 729 274 754 277 805 307 V405Z M626.5 228 L627.3 202 633 203 631 211 630 217 631.7 227 629 227 629 228Z M635 228.5 L634.7 220 634.5 218 638 213 639.2 220 641.5 228.8Z', 1.25],
      [1, 'M539 405 L564 373 586 350 626 347 651 333 690 311 701 316 727 311 785 332 805 330 V405Z', 3],
    ],
    fantasy: [
      [0.36, 'M-5 195 L225 168 341 191 413 212 462 221 491 218 500 214 505 216 510 207 513 216 517 209 519 200 521 209 524 203 527 214 531 211 534 220 538 216 538 204 543 196 548 204 562 202 564 196 567 202 572 188 575 202 578 196 581 201 584 186 588 171 594 186 594 191 608 186 611 169 614 184 621 181 621 167 624 145 629 167 629 178 633 176 636 139 640 172 644 161 644 135 647 112 650 135 650 146 653 108 655 122 659 117 659 102 664 69 668 103 668 122 672 112 674 132 678 136 682 107 685 139 688 139 690 151 696 157 701 129 705 156 705 174 710 181 716 152 719 173 721 181 726 183 729 172 732 186 738 184 743 196 753 198 759 184 763 198 769 209 775 195 782 210 805 210 V405 H-5Z', 1.6],
      [0.63, 'M-5 195 Q180 164 289 238 L304 225 309 239 320 221 330 239 339 226 346 243 351 239 356 251 362 255 370 240 377 259 385 251 391 264 398 256 403 267 410 259 415 274 421 264 426 278 437 265 443 283 Q521 305 630 320 L720 322 805 314 V405 H-5Z', 2],
      [1, 'M-5 405 L407 377 427 360 438 364 445 354 453 361 460 346 467 353 475 352 488 342 495 351 515 330 524 341 532 334 545 318 554 340 563 323 568 333 582 309 590 318 603 296 612 318 617 302 622 308 630 278 640 303 646 299 658 267 669 292 681 265 688 288 694 279 701 263 708 245 715.7 230 719 242 727 258 736 241 742 255 747 243 755 233 762 207 774 240 782 213 789 236 799 211 805 210 V405Z', 3.3],
    ],
    historical: [
      [0.43, 'M467 253 L467 247 472 243 494 195 492 192 485 192 485 189 491 189 507 150 502 149 502 147 508 147 524 129 524 117 Q515 114 495 118 Q516 110 526 109 L526 128 535 139 572 109 571 104 576 104 594 94 594 84 Q579 80 555 86 Q579 76 596 75 L596 94 614 110 620 112 622 116 649 141 665 133 665 124 640 125 Q655 120 667 117 L667 133 685 149 702 168 763 227 765 229 721 261 695 271 688 285 H489 L479 267 473 264 473 255Z M527 235 L531 251 550 254 555 245 Q551 235 527 235Z M604 245 L607 260 626 260 632 254 Q629 244 604 245Z M675 224 L681 253 697 251 Q699 227 675 224Z M537 141 L573 112 562 141 557 144 553 166 546 151Z M627 123 L647 141 Q655 157 641 175 L644 169 639 158 634 149 630 148 Q632 139 627 123Z M694 166 L758 230 752 232 693 185Z', 1.7],
      [0.72, 'M-5 263 C252 200 460 349 618 331 C678 323 712 297 805 313 V405 H-5Z', 0.7],
      [1, 'M-5 300 Q175 264 400 338 C465 339 539 376 620 360 Q749 326 805 331 V405 H-5Z', 0.7],
    ],
    horror: [
      [0.38, 'M-5 350 L211 319 288 302 327 292 408 291 475 276 520 260 561 265 621 260 676 258 805 234 V405 H-5Z'],
      [0.86, 'M-5 405 L239 378 Q363 337 444 353 L514 366 589 348 635 326 658 318 688 289 694 265 709 252 720 191 734 170 742 127 737 93 705 69 685 51 661 34 637 27 689 36 676 0 805 -5 V405Z'],
    ],
    literary: [
      [0.26, 'M620 126 Q655 121 677 111 L693 107 703 100 717 98 740 96 783 82 V268 H620Z', 3],
      [0.68, 'M-5 -5 H805 V405 H-5Z M640 68 L651 54 655 17 688 13 705 52 693 64 703 72 739 36 775 29 749 215 734 215 Q733 207 725 203 L725 196 722 196 722 203 715 211 710 203 714 194 702 199 694 212 673 211 668 203 662 205 663 194 653 196 652 184 640 183Z', 1.5],
      [1, 'M771 -5 C759 87 738 247 728 301 L742 307 740 316 763 327 782 333 782 349 805 356 V-5Z', 1.6],
    ],
    'middle-grade': [
      [0.32, 'M419 70 L439 59 460 64 464 72 Q464 86 458 105 Q445 112 430 108 Q418 85 417.5 75Z', 1.5],
      [0.67, 'M-5 356 Q154 367 289 378 C375 352 470 285 514 278 L523 272 539 269 549 270 556 272 Q557 268 563 269 Q570 262 566 227 L561 222 553 210 552 202 549 201 553 192 550 191 Q559 179 546 169 L537 179 520 171 529 157 537 160 Q533 156 535 146 Q536 145 541 150 Q552 155 563 148 L573 150 Q584 139 591 137 L588 149 Q594 145 602 144 Q598 165 587 172 L590 182 587 182 Q592 194 614 197 Q633 195 649 205 Q670 211 681 197 L686 188 691 172 693 176 700 164 C717 138 759 137 783 157 Q792 164 792 178 C788 167 769 162 759 182 L759 185 755 193 757 196 Q754 210 749 218 Q738 231 732 233 L725 239 709 244 Q684 253 658 231 L664 241 670 244 680 264 680 270 Q730 260 805 288 V405 H-5Z M568 270 L578 268 Q578 266 583 266 Q587 260 582 234 L581 234 Q577 248 567.5 272Z M591 263 Q610 259 630 263 Q631 263 637 264 Q642 253 636 250 Q623 245 617 234 L596 236 Q593 257 588 269Z M641 264 L669 266 Q669 265 673 264 Q667 248 658 247 L641 243 647 248Z', 1.5],
      [1, 'M-5 405 L420 397 453 360 475 371 505 352 498 367 530 357 546 362 566 353 576 350 587 362 594 349 614 364 633 343 645 340 650 315 645 335 664 323 652 347 671 315 674 337 689 321 703 309 712 319 718 302 731 293 746 295 751 308 759 311 772 299 782 301 805 297 V405Z', 3],
    ],
    mystery: [
      [0.37, 'M-5 223 L367 191 452 179 452 163 455 158 468 158 471 162 471 179 719 170 719 154 721 147 733 147 737 154 737 169 805 168 V186 Q778 171 737 204 V221 L712 221 C711 176 608 169 580 220 H560 C558 184 489 173 480 225 H446 Q440 194 390 199 L-5 272Z', 1],
      [0.78, 'M-5 375 L397 339 439 329 449 315 451 320 464 305 461 320 470 326 636 289 643 285 642 269 631 264 620 263 Q619 256 607 258 Q613 249 625 239 Q632 232 635 220 L630 206 637 182 647 177 643 176 650 171 649 167 Q638 164 649 163 Q650 152 655 156 Q661 152 662 163 Q673 165 661 167 L661 170 667 176 664 177 675 182 680 206 672 220 670 268 667 268 666 282 729 267 Q734 260 737 260 L738 254 742 258 743 250 749 255 Q745 246 754 246 L759 241 765 244 767 248 774 241 776 243 Q780 237 785 236 L781 246 Q793 251 805 244 V405 H-5Z M653 268 H657 V284 L653 285Z', 1.2],
      [1, 'M-5 405 L418 393 Q565 357 805 293 V405Z', 4],
    ],
    romance: [
      [0.33, 'M-5 201 L319 139 351 128 364 149 399 138 409 145 421 127 455 134 455 115 462 110 469 115 469 141 482 141 486 123 491 147 497 142 519 153 535 156 544 144 549 168 559 150 565 163 579 173 Q670 212 728 187 L805 162 V405 H-5Z', 2.5],
      [0.67, 'M255 405 L312 307 Q331 267 415 247 C509 223 605 189 673 193 L674 167 672 163 672 152 676 147 675 141 679 137 684 139 683 147 680 147 683 164 687 170 692 162 692 158 695 154 693 146 698 143 703 147 709 151 706 155 700 154 700 165 Q705 177 718 180 Q725 184 704 196 Q749 201 805 226 V287 L746 281 C723 183 604 218 573 296 L483 309 556 405Z M681 193 L682 168 687 174 692 168 693 194Z', 1.15],
      [1, 'M154 405 Q255 240 298 314 L331 306 354 318 373 310 384 345 398 352 410 375 455 348 439 370 469 392 485 381 511 394 498 373 519 373 475 312 480 288 498 300 527 289 523 313 548 299 533 325 558 327 567 346 593 349 579 325 595 340 596 305 607 331 625 330 649 333 617 354 643 349 666 376 678 345 680 383 730 372 749 344 764 341 759 322 776 309 783 321 805 301 V405Z M598 8 Q614 -5 642 1 L665 -5 H805 V72 L796 52 780 75 777 58 764 66 766 92 755 77 Q757 95 744 108 L745 80 728 86 742 72 732 69 758 63 764 51 732 49 753 32 732 35 746 23 737 15 718 25 708 46 696 32 680 63 681 37 664 39 687 27 697 17 680 22 677 14 666 19 667 6 646 28 645 9 631 26 628 14 610 33 612 20 627 8Z', 2],
    ],
    'science-fiction': [
      [0.47, 'M-5 313 L244 289 333 290 404 296 489 296 549 290 561 295 567 295 Q572 268 600 281 L607 278 615.7 277 616 238 617.6 238 617.5 277 621 278 621 281 655 281 656 290 660 286 686 284 688 279 701 276 701.5 268 707.5 267 713 254 709 253 706 251 Q680 254 665 246 Q663 243 681 229 L691.8 205 691 199 695 200 700 202 724 205 Q749 195 749 200 Q746 219 730 237 L729 248 727 253 724 253 731.5 267 742 267 742 271 758 265 774 249 805 242 V405 H-5Z M683.5 227 L693 208 698 204 721 206 Q697 217 683.5 227Z', 1.2],
      [0.7, 'M-5 394 L285 388 379 364 406 363 433 350 473 339 492 310 550 300 625 303 670 317 755 289 777 275 805 262 V405 H-5Z', 3],
      [1, 'M438 405 L513 380 561 363 588 356 598 340 625 333 679 313 718 296 753 279 776 249 805 241 V405Z', 2],
    ],
    'young-adult': [
      [0.32, 'M-5 248 L242 216 337 213 400 218 497 214 577 209 736 212 751 210 755 197 761 211 805 207 V405 H-5Z', 4],
      [0.65, 'M-5 370 L322 329 511 305 515.5 305 516 301 520 300 520 294 533 294 552 269 553 269 534 294 551 294 552 300 555 302 555 306 562 306 Q548 290 556 282 Q561 275 569 282 Q572 259 578 252 L570 255 579 246 593 241 Q582 234 590 218 Q601 203 614 216 Q627 233 612 243 L618 247 Q628 246 633 256 Q633 247 641 243 Q649 229 667 229 Q660 222 660 215 L648 210 650 201 651 194 655 196 658 187 662 189 Q670 182 680 190 Q696 188 694 208 L687 222 691 223 693 228 706 230 Q723 249 717 259 Q731 272 727 283 L728 297 805 291 V405 H-5Z M521 295 H550 V300 H521Z', 2.2],
      [1, 'M705 405 L706 380 701 378 701 364 758 352 759 272 754 270 754 253 805 248 V405Z', 1.5],
    ],
    archive: [
      [0.34, 'M84 392 L399 335 714 510 713 523 313 615 303 613 84 402Z'],
      [0.68, 'M112 213 L407 156 421 160 701 392 687 402 Q673 436 679 472 L689 483 423 540 433 609 411 595 395 616 384 548 327 565 312 560 87 314 Q59 259 112 213Z'],
      [1, 'M329 249 L350 245 V217 A52 52 0 0 1 454 217 V229 L473 245 V339 L354 360 329 341Z M372 242 L432 232 V217 A30 30 0 0 0 372 217Z'],
    ],
  }

  // Prepare each plane once from the already decoded responsive image. On a
  // pointer move the compositor only translates the finished planes.
  function surface(width, height) {
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = Math.round(height)
    canvas.setAttribute('aria-hidden', 'true')
    return canvas.getContext('2d')
  }

  async function cut(image, current) {
    const masks = scenes[image.dataset.scene]
    const height = image.dataset.scene === 'archive' ? 800 : 400
    // srcset density correction affects naturalWidth. Use the source pixels
    // for the whole illustration and a small working surface for hidden edges.
    const width = Number(/-(\d+)\.webp/.exec(image.currentSrc)?.[1]) || 800
    const ratio = width / 800
    const soft = ['beacon', 'horror'].includes(image.dataset.scene)
    const back = surface(width, height * ratio)
    const edge = surface(800, height)
    back.scale(ratio, ratio)
    back.drawImage(image, 0, 0, 800, height)
    const layers = []
    for (const [depth, outline, feather] of masks.slice().reverse()) {
      // Spread the one-time cutting work over the existing soft-focus entrance.
      await new Promise(requestAnimationFrame)
      if (!current()) return
      const piece = surface(width, height * ratio)
      const path = new Path2D(outline)
      piece.scale(ratio, ratio)
      // Paper has a sharp edge. Let mist, foliage and brushwork taper off.
      if (soft || feather) {
        piece.shadowColor = '#000'
        piece.shadowBlur = ratio * (feather ?? 8)
      }
      piece.fill(path, 'evenodd')
      piece.shadowBlur = 0
      piece.globalCompositeOperation = 'source-in'
      piece.drawImage(back.canvas, 0, 0, 800, height)
      piece.globalCompositeOperation = 'destination-over'
      piece.shadowColor = 'rgba(7, 5, 26, ' + (soft ? 0.07 + depth * 0.16 : 0.2 + depth * 0.33) + ')'
      piece.shadowBlur = (soft ? 14 : 8.3) * ratio * Math.sqrt(depth)
      piece.shadowOffsetX = -1.5 * ratio * Math.sqrt(depth)
      piece.shadowOffsetY = -3.4 * ratio * Math.sqrt(depth)
      piece.fill(path, 'evenodd')
      layers.unshift([piece.canvas, depth])

      // Extend neighbouring colours underneath the cut by 15 source units.
      // Only this narrow hidden seam can become exposed by relative travel.
      edge.globalCompositeOperation = 'copy'
      edge.drawImage(back.canvas, 0, 0, 800, height)
      edge.globalCompositeOperation = 'destination-out'
      edge.fill(path, 'evenodd')
      // Keep hair, cables and the antialiased outer rim out of the samples.
      edge.lineWidth = feather ? 8 : 5
      edge.lineJoin = 'round'
      edge.stroke(path)
      edge.globalCompositeOperation = 'destination-over'
      for (const distance of [1, 2, 4, 8]) {
        edge.drawImage(edge.canvas, distance, 0)
        edge.drawImage(edge.canvas, -distance, 0)
        edge.drawImage(edge.canvas, 0, distance)
        edge.drawImage(edge.canvas, 0, -distance)
      }
      back.save()
      back.lineJoin = 'round'
      back.lineWidth = feather ? 4 : 2
      back.strokeStyle = back.createPattern(edge.canvas, 'no-repeat')
      back.stroke(path)
      back.clip(path, 'evenodd')
      back.drawImage(edge.canvas, 0, 0, 800, height)
      back.restore()
    }
    layers.unshift([back.canvas, 0.06])
    return layers
  }

  const motion = matchMedia(
    'screen and (prefers-reduced-motion: no-preference) and (forced-colors: none)',
  )
  function start(section) {
    const controller = new AbortController()
    const options = { signal: controller.signal, passive: true }
    const image = section.querySelector('img[data-scene]')
    const elements = Array.from(section.querySelectorAll('[data-plane]'), (el) => [
      el,
      Number(el.dataset.plane),
    ])
    let layers = []
    let stack,
      blending = false
    let sourceURL = '',
      entering = true
    let x = image ? 0 : -0.9,
      y = image ? 0 : 0.55,
      targetX = 0,
      targetY = 0
    let last = 0,
      frame = 0,
      active = false,
      generation = 0

    function draw(time) {
      frame = 0
      // Remember pointer input, but keep the assembled scene registered to
      // the original until the transition is complete, even on a late decode.
      if (image && (!stack || blending)) return
      const dt = last ? Math.min(50, time - last) : 16
      last = time
      const easing = 1 - Math.exp(-dt / (entering ? 405 : 145))
      x += (targetX - x) * easing
      y += (targetY - y) * easing
      const settled = Math.abs(targetX - x) + Math.abs(targetY - y) < 0.001
      if (settled) {
        x = targetX
        y = targetY
        last = 0
        entering = false
      }
      for (const [el, z] of layers) {
        el.style.transform = 'translate3d(' + -x * 1.45 * z + '%, ' + -y * 1.05 * z + '%, 0)'
      }
      for (const [el, z] of elements) {
        el.style.translate = -x * z + 'px ' + -y * z * 0.52 + 'px'
      }
      if (!settled) schedule()
    }
    function schedule() {
      if (active && !frame) frame = requestAnimationFrame(draw)
    }
    function center() {
      targetX = targetY = 0
      schedule()
    }
    function point(event) {
      if (!active || event.pointerType === 'touch') return
      entering = false
      const rect = section.getBoundingClientRect()
      const limit = (n) => Math.min(1, Math.max(-1, n))
      targetX = limit(((event.clientX - rect.left) / rect.width) * 2 - 1)
      targetY = limit(((event.clientY - rect.top) / Math.min(rect.height, innerHeight)) * 2 - 1)
      schedule()
    }
    function clear() {
      stack?.remove()
      stack = undefined
      blending = false
      layers = []
      sourceURL = ''
    }
    async function prepare() {
      if (!active || !image?.naturalWidth || sourceURL === image.currentSrc) return
      const id = ++generation
      const url = image.currentSrc
      const current = () => active && id === generation && url === image.currentSrc
      try {
        await image.decode()
        if (!current()) return
        const next = await cut(image, current)
        if (!next || !current()) return
        const group = stack ?? document.createElement('div')
        // A higher-resolution srcset replaces the pixels without restarting
        // or cutting short a fade already in progress.
        layers = next
        sourceURL = url
        syncCrop()
        group.replaceChildren(...layers.map(([layer]) => layer))
        if (stack) {
          cancelAnimationFrame(frame)
          draw(performance.now())
          return
        }
        stack = group
        group.className = 'scene-layers'
        group.setAttribute('aria-hidden', 'true')
        image.after(group)
        // Fading individual cutouts exposes the filled seams underneath.
        // Blend the entire scene, including its fixed shadows, as one image.
        blending = true
        x = y = last = 0
        const fade = group.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 620,
          easing: 'ease-in-out',
        })
        fade.onfinish = fade.oncancel = () => {
          if (stack !== group) return
          blending = false
          schedule()
        }
      } catch {
        // Decoding or compositing can fail. The static source stays in place.
        if (current()) clear()
      }
    }
    function syncCrop() {
      if (!layers.length) return
      const { objectPosition, objectFit } = getComputedStyle(image)
      for (const [layer] of layers) Object.assign(layer.style, { objectPosition, objectFit })
    }
    const viewport = new IntersectionObserver(([entry]) => {
      if (controller.signal.aborted) return
      active = entry.isIntersecting
      if (active) {
        prepare()
        schedule()
      } else {
        generation++
        cancelAnimationFrame(frame)
        frame = last = 0
        x = y = targetX = targetY = 0
        entering = false
      }
    })
    viewport.observe(section)
    window.addEventListener(
      'pagehide',
      () => {
        generation++
        clear()
      },
      options,
    )
    window.addEventListener(
      'pageshow',
      (event) => {
        if (event.persisted) prepare()
      },
      options,
    )
    image?.addEventListener('load', prepare, options)
    // Container queries can re-crop the source on a type-size change even
    // when the browser window stays the same size.
    const crop = image && new ResizeObserver(syncCrop)
    if (image) crop.observe(image)
    section.addEventListener('pointermove', point, options)
    section.addEventListener('pointerleave', center, options)
    section.addEventListener('pointercancel', center, options)
    window.addEventListener('blur', center, options)
    return () => {
      active = false
      controller.abort()
      cancelAnimationFrame(frame)
      viewport.disconnect()
      crop?.disconnect()
      clear()
      for (const [el] of elements) el.style.removeProperty('translate')
    }
  }

  function setup() {
    if (!motion.matches) return
    const sections = new Set()
    for (const el of document.querySelectorAll('img[data-scene], [data-plane]')) {
      const section = el.closest('[data-stage], section')
      if (section) sections.add(section)
    }
    const stops = Array.from(sections, start)
    motion.addEventListener('change', () => stops.forEach((stop) => stop()), { once: true })
  }
  if (window.IntersectionObserver && window.ResizeObserver && window.Path2D) {
    setup()
    motion.addEventListener('change', setup)
  }
})()

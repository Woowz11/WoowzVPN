// 68.1.210.189:4145

document.addEventListener("DOMContentLoaded", () => {
	const StartButton = document.getElementById("Start");
	const StopButton = document.getElementById("Stop");

	StartButton.addEventListener("click", async () => {
		try {
			const IPandPort = document.getElementById("IPandPort").value.trim();
			if (!IPandPort) {
				throw new Error("Введён пустой IP и Port!");
			}

			const response = await browser.runtime.sendMessage({
				action: "SetProxy",
				IPandPort: IPandPort,
			});

			if (response.success) {
				StartButton.textContent = "ACTIVE";
				StartButton.style.background = "green";
			} else {
				alert(response.message);
			}
		} catch (e) {
			alert(e.message);
		}
	});

	StopButton.addEventListener("click", async () => {
		try {
			const response = await browser.runtime.sendMessage({
				action: "ResetProxy",
			});

			if (response.success) {
				StartButton.textContent = "START";
				StartButton.style.background = "#0078d7";
			} else {
				alert(response.message);
			}
		} catch (e) {
			alert(e.message);
		}
	});
});
export class Todo
{
	#tasks;

	#elInput;
	#elAddBtn;
	#elClearBtn;
	#elList;

	#storageKey;



	/**
	/* Constructeur
	/*
	/* Charge les tâches depuis localStorage
	/* Initialise les évènements
	/*
	/* @param String inputId
	/* @param String addBtnId
	/* @param String clearBtnId
	/* @param String listId
	/* @return void
	 */
	constructor(inputId, addBtnId, clearBtnId, listId)
	{
		this.#storageKey = "TodoTasks";

		this.#elInput = document.getElementById(inputId);
		this.#elAddBtn = document.getElementById(addBtnId);
		this.#elClearBtn = document.getElementById(clearBtnId);
		this.#elList = document.getElementById(listId);

		this.#tasks = this.#load();

		this.#initEvents();

		this.render();
	}



	/**
	/* Initialise les évènements des boutons
	/* @return void
	 */
	#initEvents()
	{
		this.#elAddBtn.addEventListener("click", () => {
			this.addTask();
		});

		this.#elInput.addEventListener("keydown", (e) => {
			if (e.key === "Enter") {
				this.addTask();
			}
		});

		this.#elClearBtn.addEventListener("click", () => {
			this.clearAll();
		});
	}



	/**
	/* Ajoute une tâche
	/* @return void
	 */
	addTask()
	{
		const text = this.#elInput.value.trim();

		if (text === "") return;

		this.#tasks.push(text);

		this.#elInput.value = "";

		this.#save();

		this.render();
	}



	/**
	/* Supprime une tâche selon l'index
	/* @param Integer index
	/* @return void
	 */
	removeTask(index)
	{
		this.#tasks.splice(index, 1);

		this.#save();

		this.render();
	}



	/**
	/* Supprime toutes les tâches
	/* @return void
	 */
	clearAll()
	{
		this.#tasks = [];

		this.#save();

		this.render();
	}



	/**
	/* Sauvegarde dans localStorage
	/* @return void
	 */
	#save()
	{
		localStorage.setItem(this.#storageKey, JSON.stringify(this.#tasks));
	}



	/**
	/* Charge les données depuis localStorage
	/* @return Array
	 */
	#load()
	{
		const data = localStorage.getItem(this.#storageKey);

		if (!data) return [];

		return JSON.parse(data);
	}



	/**
	/* Affiche la liste dans le HTML
	/* @return void
	 */
	render()
	{
		this.#elList.innerHTML = "";

		this.#tasks.forEach((task, index) => {

			const li = document.createElement("li");

			const span = document.createElement("span");
			span.textContent = task;

			const btn = document.createElement("button");
			btn.textContent = "Supprimer";

			btn.addEventListener("click", () => {
				this.removeTask(index);
			});

			li.appendChild(span);
			li.appendChild(btn);

			this.#elList.appendChild(li);
		});
	}
}
